import React, { useState, useEffect } from 'react';
import './MeusPedidos.css';
import { obterProdutosDoUsuario } from '../services/firebase';

const MeusPedidos = ({ usuario, onVoltar, onEditarProduto }) => {
  const [meusProdutos, setMeusProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregarMeusProdutos = async () => {
      if (!usuario || !usuario.uid) {
        setMeusProdutos([]);
        setLoading(false);
        return;
      }

      const produtosDoUsuario = await obterProdutosDoUsuario(usuario.uid);
      setMeusProdutos(produtosDoUsuario);
      setLoading(false);
    };

    carregarMeusProdutos();
  }, [usuario]);

  const formatarPreco = (preco) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(preco);
  };

  const formatarData = (dataString) => {
    if (!dataString) return '-';
    const data = new Date(dataString);
    return data.toLocaleDateString('pt-BR');
  };

  if (loading) {
    return (
      <div className="meus-pedidos-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Carregando seus produtos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="meus-pedidos-page">
      <div className="meus-pedidos-container">
        <div className="meus-pedidos-header">
          <button className="btn-voltar" onClick={onVoltar}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Voltar
          </button>
          <h1>📦 Meus Produtos Anunciados</h1>
          <p className="subtitle">
            Gerencie seus produtos no marketplace
          </p>
        </div>

        {meusProdutos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h2>Nenhum produto anunciado</h2>
            <p>
              Você ainda não publicou nenhum produto no marketplace.
              Anuncie seu primeiro produto para começar a vender!
            </p>
            <button className="btn-anunciar" onClick={onVoltar}>
              ➕ Anunciar Primeiro Produto
            </button>
          </div>
        ) : (
          <div className="produtos-lista">
            <div className="produtos-info">
              <span className="produtos-count">
                {meusProdutos.length} produto{meusProdutos.length !== 1 ? 's' : ''} anunciado{meusProdutos.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            {meusProdutos.map(produto => (
              <div key={produto.id} className="produto-item">
                <div className="produto-imagem">
                  <img 
                    src={produto.imagem || 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100&h=100&fit=crop'} 
                    alt={produto.nome}
                    onError={(e) => { 
                      e.target.src = 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100&h=100&fit=crop'; 
                    }}
                  />
                </div>
                
                <div className="produto-info">
                  <h3>{produto.nome}</h3>
                  <span className={`badge ${produto.condicao}`}>
                    {produto.condicao === 'novo' ? 'NOVO' : 'USADO'}
                  </span>
                  <p className="produto-descricao">
                    {produto.descricao.length > 100 
                      ? `${produto.descricao.substring(0, 100)}...` 
                      : produto.descricao}
                  </p>
                  <div className="produto-meta">
                    <span className="produto-preco">{formatarPreco(produto.preco)}</span>
                    <span className="produto-cidade">📍 {produto.cidade}</span>
                    <span className="produto-data">📅 Anunciado em {formatarData(produto.dataCadastro)}</span>
                  </div>
                </div>
                
                <div className="produto-acoes">
                  <button 
                    className="btn-editar"
                    onClick={() => onEditarProduto(produto)}
                    title="Editar produto"
                  >
                    ✏️ Editar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MeusPedidos;
