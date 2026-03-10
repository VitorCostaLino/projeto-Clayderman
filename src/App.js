import React, { useState, useEffect } from 'react';
import './App.css';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { obterUsuarioAtual, realizarLogout } from './services/firebase';

function App() {
  const [usuario, setUsuario] = useState(null);
  const [paginaAtual, setPaginaAtual] = useState('home');
  const [loading, setLoading] = useState(true);
  const [mostrarLoginModal, setMostrarLoginModal] = useState(false);

  useEffect(() => {
    const verificarUsuario = async () => {
      const usuarioAtual = await obterUsuarioAtual();
      if (usuarioAtual) {
        setUsuario(usuarioAtual);
      }
      setLoading(false);
    };

    verificarUsuario();
  }, []);

  const handleLoginSuccess = async (usuarioLogado) => {
    // Buscar dados atualizados do usuário para garantir que temos o uid
    const usuarioAtual = await obterUsuarioAtual();
    setUsuario(usuarioAtual);
    setMostrarLoginModal(false);
  };

  const handleLogout = async () => {
    await realizarLogout();
    setUsuario(null);
  };

  const handleRegisterClick = () => {
    setPaginaAtual('cadastro');
  };

  const handleLoginClick = () => {
    setPaginaAtual('login');
  };

  const handleAdminClick = () => {
    setPaginaAtual('login');
    setMostrarLoginModal(true);
  };

  const handleRegisterSuccess = (novoUsuario) => {
    setUsuario(novoUsuario);
    setPaginaAtual('home');
    setMostrarLoginModal(false);
  };

  const handleTentarComprar = () => {
    if (!usuario || !usuario.uid) {
      setMostrarLoginModal(true);
      setPaginaAtual('login');
    }
  };

  const handleFecharLoginModal = () => {
    setMostrarLoginModal(false);
  };

  if (loading) {
    return (
      <div className="App loading-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="App">
      <Home 
        usuario={usuario}
        onLogout={handleLogout}
        onTentarComprar={handleTentarComprar}
        mostrarLoginModal={mostrarLoginModal}
        onFecharLoginModal={handleFecharLoginModal}
        onAdminClick={handleAdminClick}
      />
      {mostrarLoginModal && paginaAtual === 'login' && (
        <div className="modal-overlay" onClick={handleFecharLoginModal}>
          <div onClick={(e) => e.stopPropagation()}>
            <Login 
              onLoginSuccess={handleLoginSuccess}
              onRegisterClick={handleRegisterClick}
              isModal={true}
              onClose={handleFecharLoginModal}
            />
          </div>
        </div>
      )}
      {mostrarLoginModal && paginaAtual === 'cadastro' && (
        <div className="modal-overlay" onClick={handleFecharLoginModal}>
          <div onClick={(e) => e.stopPropagation()}>
            <Register 
              onRegisterSuccess={handleRegisterSuccess}
              onLoginClick={handleLoginClick}
              isModal={true}
              onClose={handleFecharLoginModal}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
