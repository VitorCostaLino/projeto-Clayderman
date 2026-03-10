import React, { useState, useEffect } from 'react';
import './AdminDashboard.css';
import { obterProdutos, excluirProduto } from '../services/firebase';

const AdminDashboard = ({ usuario, onVoltar, onEditarProduto }) => {
  const [todosProdutos, setTodosProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState('todos');
  const [busca, setBusca] = useState('');

  useEffect(() => {
    const carregarProdutos = async () => {
      const produtos = await obterProdutos();
      setTodosProdutos(produtos);
      setLoading(false);
    };
    carregarProdutos();
  }, []);

  const produtosFiltrados = todosProdutos.filter(produto => {
    // Filtro por busca
    if (busca && !produto.nome.toLowerCase().includes(busca.toLowerCase())) {
      return false;
    }

    // Filtro por tipo
    if (filtro === 'sem_dono') {
      return !produto.usuarioId;
    }
    if (filtro === 'com_dono') {
      return !!produto.usuarioId;
    }

    return true;
  });

  const handleExcluir = async (produto) => {
    const confirmacao = window.confirm(
      `⚠️ ATENÇÃO: Você é administrador!\n\nTem certeza que deseja excluir "${produto.nome}"?\n\nEsta ação não pode ser desfeita.`
    );
    
    if (confirmacao) {
      const sucesso = await excluirProduto(produto.id);
      if (sucesso) {
        const produtosAtualizados = await obterProdutos();
        setTodosProdutos(produtosAtualizados);
      }
    }
  };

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

  const getEstatisticas = () => {
    const total = todosProdutos.length;
    const comDono = todosProdutos.filter(p => p.usuarioId).length;
    const semDono = total - comDono;
    const totalValor = todosProdutos.reduce((acc, p) => acc + p.preco, 0);

    return { total, comDono, semDono, totalValor };
  };

  const estatisticas = getEstatisticas();

  if (loading) {
    return (
      <div className="admin-dashboard-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Carregando dados do sistema...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-page">
      <div className="admin-dashboard-container">
        <div className="admin-header">
          <button className="btn-voltar" onClick={onVoltar}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Voltar
          </button>
          <div className="admin-title">
            <h1>👑 Painel do Administrador</h1>
            <span className="admin-badge">CHEFE</span>
          </div>
          <p className="subtitle">
            Gerencie todos os produtos do marketplace
          </p>
        </div>

        <div className="estatisticas-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-content">
              <span className="stat-value">{estatisticas.total}</span>
              <span className="stat-label">Total Produtos</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👤</div>
            <div className="stat-content">
              <span className="stat-value">{estatisticas.comDono}</span>
              <span className="stat-label">Com Dono</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🌐</div>
            <div className="stat-content">
              <span className="stat-value">{estatisticas.semDono}</span>
              <span className="stat-label">Sem Dono</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <span className="stat-value">{formatarPreco(estatisticas.totalValor)}</span>
              <span className="stat-label">Valor Total</span>
            </div>
          </div>
        </div>

        <div className="filtros-section">
          <div className="busca-input">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Buscar produto..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
          
          <div className="filtro-botoes">
            <button 
              className={filtro === 'todos' ? 'active' : ''}
              onClick={() => setFiltro('todos')}
            >
              Todos
            </button>
            <button 
              className={filtro === 'com_dono' ? 'active' : ''}
              onClick={() => setFiltro('com_dono')}
            >
              Com Dono
            </button>
            <button 
              className={filtro === 'sem_dono' ? 'active' : ''}
              onClick={() => setFiltro('sem_dono')}
            >
              Sem Dono
            </button>
          </div>
        </div>

        <div className="produtos-table">
          <table>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Condição</th>
                <th>Preço</th>
                <th>Cidade</th>
                <th>Dono</th>
                <th>Data</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtosFiltrados.map(produto => (
                <tr key={produto.id}>
                  <td className="produto-cell">
                    <img 
                      src={produto.imagem || 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=50&h=50&fit=crop'} 
                      alt={produto.nome}
                      onError={(e) => { 
                        e.target.src = 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=50&h=50&fit=crop'; 
                      }}
                    />
                    <span className="produto-nome">{produto.nome}</span>
                  </td>
                  <td>
                    <span className="badge-categoria">{produto.categoria}</span>
                  </td>
                  <td>
                    <span className={`badge-condicao ${produto.condicao}`}>
                      {produto.condicao}
                    </span>
                  </td>
                  <td className="preco-cell">{formatarPreco(produto.preco)}</td>
                  <td>{produto.cidade}</td>
                  <td>
                    {produto.usuarioId ? (
                      <span className="badge-dono">✓</span>
                    ) : (
                      <span className="badge-sem-dono">-</span>
                    )}
                  </td>
                  <td>{formatarData(produto.dataCadastro)}</td>
                  <td className="acoes-cell">
                    <button 
                      className="btn-action editar"
                      onClick={() => onEditarProduto(produto)}
                      title="Editar produto"
                    >
                      ✏️
                    </button>
                    <button 
                      className="btn-action excluir"
                      onClick={() => handleExcluir(produto)}
                      title="Excluir produto"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {produtosFiltrados.length === 0 && (
            <div className="empty-table">
              <p>Nenhum produto encontrado com os filtros selecionados.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
