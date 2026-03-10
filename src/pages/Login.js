import React, { useState, useEffect } from 'react';
import './Login.css';
import {
  realizarLogin,
  realizarLoginAdmin
} from '../services/firebase';


const Login = ({ onLoginSuccess, onRegisterClick, isModal, onClose }) => {
  const [formData, setFormData] = useState({
    email: '',
    senha: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');
  const [forgotError, setForgotError] = useState('');
  
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminData, setAdminData] = useState({
    email: '',
    senha: '',
    pin: ''
  });
  const [adminError, setAdminError] = useState('');

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  useEffect(() => {
    if (error) setError('');
  }, [formData.email, formData.senha]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validarEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email.trim() || !formData.senha.trim()) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    if (!validarEmail(formData.email)) {
      setError('Por favor, insira um email válido');
      return;
    }

    setLoading(true);

    try {
      const usuario = await realizarLogin(formData.email, formData.senha);
      
      if (onLoginSuccess) {
        onLoginSuccess(usuario);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setForgotError('');
    setForgotMessage('');

    if (!forgotEmail.trim()) {
      setForgotError('Por favor, insira seu email');
      return;
    }

    if (!validarEmail(forgotEmail)) {
      setForgotError('Por favor, insira um email válido');
      return;
    }

    setForgotMessage('Funcionalidade de recuperação de senha via Firebase Auth. Use o login do Firebase.');
  };

  const closeForgotModal = () => {
    setShowForgotModal(false);
    setForgotEmail('');
    setForgotMessage('');
    setForgotError('');
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAdminError('');

    if (!adminData.email.trim() || !adminData.senha.trim() || !adminData.pin.trim()) {
      setAdminError('Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);

    try {
      const admin = await realizarLoginAdmin(adminData.email, adminData.senha, adminData.pin);
      
      if (onLoginSuccess) {
        onLoginSuccess(admin);
      }
    } catch (err) {
      setAdminError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const closeAdminModal = () => {
    setShowAdminModal(false);
    setAdminData({ email: '', senha: '', pin: '' });
    setAdminError('');
  };

  const handleAdminChange = (e) => {
    const { name, value } = e.target;
    setAdminData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          {onClose && (
            <button className="login-close-btn" onClick={onClose}>
              ×
            </button>
          )}
          
          <div className="login-header">
            <div className="login-logo">
              <span>⚡</span>
            </div>
            <h1 className="login-title">TechMarket</h1>
            <p className="login-subtitle">Faça login para continuar</p>
          </div>

          
          <form className="login-form" onSubmit={handleSubmit}>
            
            {error && (
              <div className="error-message">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {error}
              </div>
            )}

            
            <div className="form-group">
              <label htmlFor="email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Email
              </label>
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="seu.email@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
            </div>

            
            <div className="form-group">
              <label htmlFor="senha">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Senha
              </label>
              <div className="input-wrapper password-input">
                <input
                  type={showPassword ? "text" : "password"}
                  id="senha"
                  name="senha"
                  placeholder="••••••••"
                  value={formData.senha}
                  onChange={handleChange}
                  autoComplete="current-password"
                />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            
            <div className="forgot-password">
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
              >
                Esqueceu a senha?
              </button>
            </div>

            
            <button
              type="submit"
              className={`login-button ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? '' : 'Entrar'}
            </button>

            
          </form>

          
          <div className="login-footer">
            <p>
              Não tem uma conta?{' '}
              <button type="button" onClick={onRegisterClick}>
                Cadastre-se
              </button>
            </p>
          </div>
        </div>
      </div>

      
      {showForgotModal && (
        <div className="modal-overlay" onClick={closeForgotModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Recuperar Senha</h2>
              <button className="modal-close" onClick={closeForgotModal}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <p>
                Digite seu email cadastrado e enviaremos instruções
                para recuperar sua senha.
              </p>
              
              {forgotError && (
                <div className="error-message" style={{ marginBottom: '15px' }}>
                  {forgotError}
                </div>
              )}

              {forgotMessage && (
                <div className="success-message" style={{ marginBottom: '15px' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  {forgotMessage}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="forgotEmail">Email cadastrado</label>
                <div className="input-wrapper">
                  <input
                    type="email"
                    id="forgotEmail"
                    placeholder="seu.email@gmail.com"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                  />
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={closeForgotModal}>
                Cancelar
              </button>
              <button className="submit-btn" onClick={handleForgotPassword}>
                Enviar
              </button>
            </div>
          </div>
        </div>
      )}

      
      {showAdminModal && (
        <div className="modal-overlay" onClick={closeAdminModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>🔐 Login de Administrador</h2>
              <button className="modal-close" onClick={closeAdminModal}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <p style={{ marginBottom: '20px', color: '#666' }}>
                Acesso restrito apenas para administradores do sistema.
              </p>
              <p style={{ marginBottom: '15px', color: '#888', fontSize: '0.85rem' }}>
                <strong>Como Admin:</strong><br/>
                1. Tenha uma conta Gmail cadastrada no sistema<br/>
                2. Use seu email Gmail para login<br/>
                3. Use sua senha do Firebase<br/>
                4. PIN de Segurança: <strong>92369373</strong>
              </p>
              
              {adminError && (
                <div className="error-message" style={{ marginBottom: '15px' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {adminError}
                </div>
              )}

              <form onSubmit={handleAdminLogin}>
                <div className="form-group">
                  <label htmlFor="adminEmail">Email do Administrador</label>
                  <div className="input-wrapper">
                    <input
                      type="email"
                      id="adminEmail"
                      name="email"
                      placeholder="Vitor@gmail.com"
                      value={adminData.email}
                      onChange={handleAdminChange}
                      autoComplete="off"
                    />
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="adminSenha">Senha</label>
                  <div className="input-wrapper">
                    <input
                      type="password"
                      id="adminSenha"
                      name="senha"
                      placeholder="••••••••"
                      value={adminData.senha}
                      onChange={handleAdminChange}
                      autoComplete="off"
                    />
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="adminPin">PIN de Segurança</label>
                  <div className="input-wrapper">
                    <input
                      type="password"
                      id="adminPin"
                      name="pin"
                      placeholder="••••••••"
                      maxLength="8"
                      value={adminData.pin}
                      onChange={handleAdminChange}
                      autoComplete="off"
                    />
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </div>
                </div>

                <div className="modal-footer" style={{ marginTop: '20px' }}>
                  <button type="button" className="cancel-btn" onClick={closeAdminModal}>
                    Cancelar
                  </button>
                  <button 
                    type="submit" 
                    className={`submit-btn ${loading ? 'loading' : ''}`}
                    disabled={loading}
                  >
                    {loading ? 'Entrando...' : 'Entrar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
