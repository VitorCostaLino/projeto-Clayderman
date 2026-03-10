import React, { useState, useEffect } from 'react';
import './Home.css';
import Navbar from '../components/Navbar';
import Filters from '../components/Filters';
import ProductCard from '../components/ProductCard';
import ProductForm from '../components/ProductForm';
import ProductDetail from '../components/ProductDetail';
import PaymentScreen from '../components/PaymentScreen';
import PaymentConfirmation from '../components/PaymentConfirmation';
import MeusPedidos from './MeusPedidos';
import RastreamentoEntrega from './RastreamentoEntrega';
import AdminDashboard from './AdminDashboard';
import { 
  obterProdutos, 
  salvarProduto, 
  atualizarProduto, 
  excluirProduto,
  filtrarProdutos,
  verificarSeTemProdutos
} from '../services/firebase';


const Home = ({ usuario, onLogout, onTentarComprar, mostrarLoginModal, onFecharLoginModal, onAdminClick }) => {
  const [produtos, setProdutos] = useState([]);
  
  const [filtros, setFiltros] = useState({
    busca: '',
    condicao: '',
    categoria: '',
    cidade: ''
  });
  
  const [modalAberto, setModalAberto] = useState(false);
  const [produtoEmEdicao, setProdutoEmEdicao] = useState(null);
  
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [telaPagamento, setTelaPagamento] = useState(false);
  const [telaConfirmacao, setTelaConfirmacao] = useState(false);
  const [dadosPagamento, setDadosPagamento] = useState(null);
  const [carrinho, setCarrinho] = useState([]);

  // Estado para as novas páginas
  const [paginaAtual, setPaginaAtual] = useState('home'); // home, meusPedidos, rastreamento, admin
  const [temProdutosPostados, setTemProdutosPostados] = useState(false);

  useEffect(() => {
    const carregarProdutos = async () => {
      const produtosCarregados = await obterProdutos();
      setProdutos(produtosCarregados);
    };
    carregarProdutos();
  }, []);

  // Verificar se o usuário tem produtos postados
  useEffect(() => {
    const verificarProdutos = async () => {
      if (usuario && usuario.uid && !usuario.isAdmin) {
        const temProdutos = await verificarSeTemProdutos(usuario.uid);
        setTemProdutosPostados(temProdutos);
      } else {
        setTemProdutosPostados(false);
      }
    };
    verificarProdutos();
  }, [usuario, produtos]);

  useEffect(() => {
    if (mostrarLoginModal) {
      setProdutoSelecionado(null);
      setTelaPagamento(false);
    }
  }, [mostrarLoginModal]);

  const produtosFiltrados = filtrarProdutos(produtos, filtros);

  const handleAdicionarClick = () => {
    if (!usuario || !usuario.uid) {
      onTentarComprar();
      return;
    }
    setProdutoEmEdicao(null);
    setModalAberto(true);
  };

  const handleLoginClick = () => {
    onTentarComprar();
  };

  const handleEditar = (produto) => {
    // Verificar permissão: admin pode editar qualquer produto
    // usuário normal só pode editar seus próprios produtos
    if (usuario && usuario.isAdmin) {
      setProdutoEmEdicao(produto);
      setModalAberto(true);
      return;
    }

    if (produto.usuarioId === usuario?.uid) {
      setProdutoEmEdicao(produto);
      setModalAberto(true);
    } else {
      alert('Você só pode editar seus próprios produtos.');
    }
  };

  const handleExcluir = async (produto) => {
    // Verificar permissão: admin pode excluir qualquer produto
    // usuário normal só pode excluir seus próprios produtos
    if (usuario && usuario.isAdmin) {
      const confirmacao = window.confirm(
        `⚠️ ATENÇÃO: Você é administrador!\n\nTem certeza que deseja excluir "${produto.nome}"?`
      );
      
      if (confirmacao) {
        const sucesso = await excluirProduto(produto.id);
        if (sucesso) {
          const produtosAtualizados = await obterProdutos();
          setProdutos(produtosAtualizados);
        }
      }
      return;
    }

    if (produto.usuarioId !== usuario?.uid) {
      alert('Você só pode excluir seus próprios produtos.');
      return;
    }

    const confirmacao = window.confirm(
      `Tem certeza que deseja excluir "${produto.nome}"?`
    );
    
    if (confirmacao) {
      const sucesso = await excluirProduto(produto.id);
      if (sucesso) {
        const produtosAtualizados = await obterProdutos();
        setProdutos(produtosAtualizados);
      }
    }
  };

  const handleSalvar = async (dadosProduto) => {
    try {
      if (produtoEmEdicao) {
        await atualizarProduto(produtoEmEdicao.id, dadosProduto);
      } else {
        // Salvar com o ID do usuário
        await salvarProduto(dadosProduto, usuario?.uid);
      }
      
      const produtosAtualizados = await obterProdutos();
      setProdutos(produtosAtualizados);
      
      // Atualizar flag de produtos postados
      if (usuario && !usuario.isAdmin) {
        const temProdutos = await verificarSeTemProdutos(usuario.uid);
        setTemProdutosPostados(temProdutos);
      }
      
      setModalAberto(false);
      setProdutoEmEdicao(null);
    } catch (error) {
      alert('Erro ao salvar produto: ' + error.message);
    }
  };

  const handleFecharModal = () => {
    setModalAberto(false);
    setProdutoEmEdicao(null);
  };

  const handleFiltrar = (novosFiltros) => {
    setFiltros(novosFiltros);
  };

  const handleVerDetalhes = (produto) => {
    setProdutoSelecionado(produto);
  };

  const handleFecharDetalhes = () => {
    setProdutoSelecionado(null);
  };

  const handleIniciarCompra = (produto) => {
    if (!usuario || !usuario.uid) {
      onTentarComprar();
      return;
    }
    setProdutoSelecionado(produto);
    setTelaPagamento(true);
  };

  const handleConfirmarPagamento = (dados) => {
    setTelaPagamento(false);
    setProdutoSelecionado(null);
    setDadosPagamento(dados);
    setTelaConfirmacao(true);
  };

  const handleFecharPagamento = () => {
    setTelaPagamento(false);
    setProdutoSelecionado(null);
  };

  const handleFecharConfirmacao = () => {
    setTelaConfirmacao(false);
    setDadosPagamento(null);
  };

  // Handlers para navegação
  const handleMeusPedidosClick = () => {
    if (usuario && (usuario.isGuest || usuario.isAdmin)) {
      if (usuario.isAdmin) {
        setPaginaAtual('admin');
      } else {
        alert('Faça login para acessar Meus Pedidos');
        onTentarComprar();
      }
    } else {
      setPaginaAtual('meusPedidos');
    }
  };

  const handleRastreamentoClick = () => {
    setPaginaAtual('rastreamento');
  };

  const handleVoltar = () => {
    setPaginaAtual('home');
    // Recarregar produtos ao voltar
    const carregarProdutos = async () => {
      const produtosCarregados = await obterProdutos();
      setProdutos(produtosCarregados);
    };
    carregarProdutos();
  };

  const handleEditarProdutoFromList = (produto) => {
    setProdutoEmEdicao(produto);
    setModalAberto(true);
  };

  // Renderizar a página appropriate
  const renderizarPagina = () => {
    switch (paginaAtual) {
      case 'meusPedidos':
        return (
          <MeusPedidos 
            usuario={usuario} 
            onVoltar={handleVoltar}
            onEditarProduto={handleEditarProdutoFromList}
          />
        );
      case 'rastreamento':
        return (
          <RastreamentoEntrega onVoltar={handleVoltar} />
        );
      case 'admin':
        return (
          <AdminDashboard 
            usuario={usuario} 
            onVoltar={handleVoltar}
            onEditarProduto={handleEditarProdutoFromList}
          />
        );
      default:
        return renderizarHome();
    }
  };

  const renderizarHome = () => (
    <>
      <main className="main-content">
        <div className="container">
          
          <div className="page-header">
            <h2 className="page-title">🎯 Encontre o melhor eletrônico</h2>
            <p className="page-subtitle">
              {produtosFiltrados.length} produto{produtosFiltrados.length !== 1 ? 's' : ''} encontrado{produtosFiltrados.length !== 1 ? 's' : ''}
            </p>
          </div>

          
          <Filters filtros={filtros} onFiltrar={handleFiltrar} />

          
          {produtosFiltrados.length > 0 ? (
            <div className="products-grid">
              {produtosFiltrados.map(produto => (
                <ProductCard
                  key={produto.id}
                  produto={produto}
                  usuario={usuario}
                  temProdutosPostados={temProdutosPostados}
                  onEditar={handleEditar}
                  onExcluir={handleExcluir}
                  onVerDetalhes={handleVerDetalhes}
                />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <div className="no-products-icon">🔍</div>
              <h3>Nenhum produto encontrado</h3>
              <p>
                {produtos.length === 0 
                  ? 'Seja o primeiro a publicar um produto!'
                  : 'Tente ajustar os filtros para encontrar mais produtos.'}
              </p>
              {produtos.length === 0 && (
                <button 
                  className="btn-primeiro-produto"
                  onClick={handleAdicionarClick}
                >
                  ➕ Publicar Primeiro Produto
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      
      {modalAberto && (
        <ProductForm
          produto={produtoEmEdicao}
          onSalvar={handleSalvar}
          onFechar={handleFecharModal}
        />
      )}

      
      {produtoSelecionado && !telaPagamento && (
        <ProductDetail
          produto={produtoSelecionado}
          onFechar={handleFecharDetalhes}
          onComprar={handleIniciarCompra}
        />
      )}

      
      {telaPagamento && produtoSelecionado && (
        <PaymentScreen
          produto={produtoSelecionado}
          onFechar={handleFecharPagamento}
          onConfirmar={handleConfirmarPagamento}
        />
      )}

      
      {telaConfirmacao && dadosPagamento && (
        <PaymentConfirmation
          dadosPagamento={dadosPagamento}
          onFechar={handleFecharConfirmacao}
        />
      )}

      
      <footer className="footer">
        <p>© 2024 TechMarket - Marketplace de Eletrônicos | TCC Desenvolvimento de Sistemas</p>
      </footer>
    </>
  );

  return (
    <div className="home">
      
      <Navbar 
        onAdicionarClick={handleAdicionarClick} 
        usuario={usuario} 
        onLogout={onLogout} 
        onLoginClick={handleLoginClick} 
        onAdminClick={onAdminClick}
        onMeusPedidosClick={handleMeusPedidosClick}
        onRastreamentoClick={handleRastreamentoClick}
      />

      {renderizarPagina()}
    </div>
  );
};

export default Home;
