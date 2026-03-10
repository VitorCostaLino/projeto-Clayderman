import React from 'react';
import './ProductDetail.css';


const ProductDetail = ({ produto, onFechar, onComprar }) => {
  if (!produto) return null;

  const formatarPreco = (preco) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(preco);
  };

  const ehNovo = produto.condicao === 'novo';

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="product-detail-modal" onClick={(e) => e.stopPropagation()}>
        
        <button className="detail-fechar" onClick={onFechar}>
          ×
        </button>

        <div className="product-detail-container">
          
          <div className="product-detail-imagem">
            <img 
              src={produto.imagem || 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop'} 
              alt={produto.nome}
            />
            <div className={`detail-badge ${ehNovo ? 'badge-novo' : 'badge-usado'}`}>
              {ehNovo ? 'NOVO' : 'USADO'}
            </div>
          </div>

          
          <div className="product-detail-info">
            
            <div className="detail-header">
              <h2 className="detail-titulo">{produto.nome}</h2>
              <div className="detail-preco">{formatarPreco(produto.preco)}</div>
            </div>

            
            <div className="detail-categoria">
              <span className="categoria-label">Categoria:</span>
              <span className="categoria-valor">
                {produto.categoria === 'computadores' && '💻 Computadores'}
                {produto.categoria === 'celulares' && '📱 Celulares'}
                {produto.categoria === 'notebooks' && '🖥️ Notebooks'}
                {produto.categoria === 'pecas' && '🔧 Peças'}
              </span>
            </div>

            
            <div className="detail-descricao">
              <h3>Descrição</h3>
              <p>{produto.descricao}</p>
            </div>

            
            <div className="detail-localizacao">
              <span className="localizacao-icon">📍</span>
              <span className="localizacao-texto">
                {produto.cidade} - {produto.vendedor?.estado || 'Brasil'}
              </span>
            </div>

            
            {produto.vendedor && (
              <div className="detail-vendedor">
                <h3>Informações do Vendedor</h3>
                <div className="vendedor-card">
                  <div className="vendedor-nome">
                    <span className="vendedor-icon">🏪</span>
                    {produto.vendedor.nome}
                  </div>
                  <div className="vendedor-documento">
                    <span className="documento-label">CPF/CNPJ:</span>
                    <span className="documento-valor">{produto.vendedor.cpfCnpj}</span>
                  </div>
                  <div className="vendedor-endereco">
                    <span className="endereco-icon">📮</span>
                    {produto.vendedor.endereco}, {produto.vendedor.cidade} - {produto.vendedor.estado}
                  </div>
                </div>
              </div>
            )}

            
            <button className="btn-comprar-detalhes" onClick={() => onComprar(produto)}>
              💳 Comprar Agora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
