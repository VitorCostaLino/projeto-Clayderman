import React from 'react';
import './ProductCard.css';


const CATEGORIAS_ICONE = {
  computadores: { label: 'Computadores', icon: '💻' },
  celulares: { label: 'Celulares', icon: '📱' },
  notebooks: { label: 'Notebooks', icon: '🖥️' },
  pecas: { label: 'Peças', icon: '🔧' }
};

const IMAGEM_DEFAULT = 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop';

const formatarPreco = (preco) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(preco);
};

const ProductCard = ({ produto, onEditar, onExcluir, onVerDetalhes, usuario, temProdutosPostados }) => {
  const categoriaInfo = CATEGORIAS_ICONE[produto.categoria] || { label: produto.categoria, icon: '📦' };
  const ehNovo = produto.condicao === 'novo';

  // Admin pode editar/excluir qualquer produto
  // Usuário normal só pode editar/excluir seus próprios produtos
  // E só pode ver os botões se tiver produtos postados
  const podeEditar = usuario && (
    usuario.isAdmin || 
    (produto.usuarioId === usuario.uid && temProdutosPostados)
  );

  return (
    <div className={`product-card ${ehNovo ? 'card-novo' : 'card-usado'}`} onClick={() => onVerDetalhes(produto)}>
      
      <div className={`card-badge ${ehNovo ? 'badge-novo' : 'badge-usado'}`}>
        {ehNovo ? 'NOVO' : 'USADO'}
      </div>

      
      <div className="card-imagem">
        <img 
          src={produto.imagem || IMAGEM_DEFAULT} 
          alt={produto.nome}
          onError={(e) => { e.target.src = IMAGEM_DEFAULT; }}
        />
      </div>

      
      <div className="card-header">
        <span className="card-icon">{categoriaInfo.icon}</span>
        <span className="card-categoria">{categoriaInfo.label}</span>
      </div>

      
      <h3 className="card-title">{produto.nome}</h3>

      
      <div className="card-preco">
        {formatarPreco(produto.preco)}
      </div>

      
      <p className="card-descricao">
        {produto.descricao.length > 80 
          ? `${produto.descricao.substring(0, 80)}...` 
          : produto.descricao}
      </p>

      
      <div className="card-localizacao">
        <span className="localizacao-icon">📍</span>
        <span className="localizacao-texto">{produto.cidade}</span>
      </div>

      
      <button 
        className="btn-ver-detalhes"
        onClick={(e) => {
          e.stopPropagation();
          onVerDetalhes(produto);
        }}
      >
        👁️ Ver Detalhes
      </button>

      
      {podeEditar && (
        <div className="card-acoes" onClick={(e) => e.stopPropagation()}>
          <button 
            className="btn-editar"
            onClick={() => onEditar(produto)}
            title="Editar produto"
          >
            ✏️ Editar
          </button>
          <button 
            className="btn-excluir"
            onClick={() => onExcluir(produto)}
            title="Excluir produto"
          >
            🗑️ Excluir
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
