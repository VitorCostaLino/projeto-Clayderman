import React, { useState, useEffect } from 'react';
import './Register.css';
import { cadastrarUsuario } from '../services/firebase';


const Register = ({ onRegisterSuccess, onLoginClick, isModal, onClose }) => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: '',
    cpfCnpj: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [emailChecked, setEmailChecked] = useState(false);

  useEffect(() => {
    if (error) setError('');
  }, [formData.nome, formData.email, formData.senha, formData.confirmarSenha, formData.cpfCnpj]);

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  const getPasswordStrength = (senha) => {
    if (!senha) return { level: 0, text: '' };
    
    let strength = 0;
    if (senha.length >= 6) strength++;
    if (senha.length >= 8) strength++;
    if (/[A-Z]/.test(senha)) strength++;
    if (/[0-9]/.test(senha)) strength++;
    if (/[^A-Za-z0-9]/.test(senha)) strength++;

    if (strength <= 2) return { level: 'weak', text: 'Senha fraca' };
    if (strength <= 3) return { level: 'medium', text: 'Senha média' };
    return { level: 'strong', text: 'Senha forte' };
  };

  const passwordStrength = getPasswordStrength(formData.senha);

  const validarEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validarCpfCnpj = (valor) => {
    const numeros = valor.replace(/\D/g, '');
    return numeros.length === 11 || numeros.length === 14;
  };

  const formatarCpfCnpj = (valor) => {
    const numeros = valor.replace(/\D/g, '');
    if (numeros.length <= 11) {
      return numeros.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    } else {
      return numeros.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'email') {
      setEmailChecked(false);
    }
  };

  const handleEmailBlur = async () => {
    // Firebase handles email verification on signup
    if (formData.email && validarEmail(formData.email)) {
      setEmailChecked(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.nome.trim()) {
      setError('Por favor, preencha seu nome');
      return;
    }

    if (!formData.email.trim()) {
      setError('Por favor, preencha seu email');
      return;
    }

    if (!validarEmail(formData.email)) {
      setError('Por favor, insira um email válido');
      return;
    }

    if (!formData.senha) {
      setError('Por favor, crie uma senha');
      return;
    }

    if (formData.senha.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    if (formData.senha !== formData.confirmarSenha) {
      setError('As senhas não conferem');
      return;
    }

    if (!formData.cpfCnpj.trim()) {
      setError('Por favor, preencha seu CPF ou CNPJ');
      return;
    }

    if (!validarCpfCnpj(formData.cpfCnpj)) {
      setError('CPF ou CNPJ inválido. Digite 11 dígitos (CPF) ou 14 dígitos (CNPJ)');
      return;
    }

    if (!acceptTerms) {
      setError('Você precisa aceitar os Termos de Uso');
      return;
    }

    setLoading(true);

    try {
      const usuario = await cadastrarUsuario(
        formData.nome,
        formData.email,
        formData.senha
      );

      setSuccess('Cadastro realizado com sucesso! Entrando...');
      
      setTimeout(() => {
        if (onRegisterSuccess) {
          onRegisterSuccess(usuario);
        }
      }, 1500);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-card">
          
          <div className="register-header">
            <div className="register-logo">
              <span>⚡</span>
            </div>
            <h1 className="register-title">Criar Conta</h1>
            <p className="register-subtitle">Junte-se ao TechMarket</p>
          </div>

          
          <form className="register-form" onSubmit={handleSubmit}>
            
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

            
            {success && (
              <div className="success-message">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                {success}
              </div>
            )}

            
            <div className="form-group">
              <label htmlFor="nome">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                Nome Completo
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  placeholder="Seu nome completo"
                  value={formData.nome}
                  onChange={handleChange}
                  autoComplete="name"
                />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            </div>

            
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
                  onBlur={handleEmailBlur}
                  autoComplete="email"
                  className={emailChecked && !error && formData.email ? 'valid' : ''}
                />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
            </div>

            
            <div className="form-group">
              <label htmlFor="cpfCnpj">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
                CPF ou CNPJ
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="cpfCnpj"
                  name="cpfCnpj"
                  placeholder="000.000.000-00 ou 00.000.000/0000-00"
                  value={formData.cpfCnpj}
                  onChange={handleChange}
                  autoComplete="off"
                  maxLength="18"
                />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              {formData.cpfCnpj && (
                <span className="input-hint">
                  {validarCpfCnpj(formData.cpfCnpj) 
                    ? `✓ ${formData.cpfCnpj.replace(/\D/g, '').length === 11 ? 'CPF' : 'CNPJ'} válido`
                    : 'Digite 11 dígitos (CPF) ou 14 dígitos (CNPJ)'}
                </span>
              )}
            </div>

            
            <div className="form-row">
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
                    autoComplete="new-password"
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
                {formData.senha && (
                  <div className="password-strength">
                    <div className="strength-bar">
                      <div className={`strength-fill ${passwordStrength.level}`}></div>
                    </div>
                    <span className={`strength-text ${passwordStrength.level}`}>
                      {passwordStrength.text}
                    </span>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="confirmarSenha">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  Confirmar
                </label>
                <div className="input-wrapper password-input">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmarSenha"
                    name="confirmarSenha"
                    placeholder="••••••••"
                    value={formData.confirmarSenha}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? (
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
                {formData.confirmarSenha && formData.senha !== formData.confirmarSenha && (
                  <span className="input-hint" style={{ color: '#ef4444' }}>
                    As senhas não conferem
                  </span>
                )}
              </div>
            </div>

            
            <div className="terms-checkbox">
              <input
                type="checkbox"
                id="termos"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
              />
              <label htmlFor="termos">
                Eu li e aceito os <a href="#termos">Termos de Uso</a> e{' '}
                <a href="#privacidade">Política de Privacidade</a>
              </label>
            </div>

            
            <button
              type="submit"
              className={`register-button ${loading ? 'loading' : ''}`}
              disabled={loading || success}
            >
              {loading ? '' : 'Criar Conta'}
            </button>
          </form>

          
          <div className="register-footer">
            <p>
              Já tem uma conta?{' '}
              <button type="button" onClick={onLoginClick}>
                Faça login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
