import React, { useState } from 'react';
import './PaymentScreen.css';


const PaymentScreen = ({ produto, onFechar, onConfirmar }) => {
  const [metodoPagamento, setMetodoPagamento] = useState('pix');
  const [parcelas, setParcelas] = useState(1);
  const [cartao, setCartao] = useState({
    numero: '',
    nome: '',
    validade: '',
    cvv: ''
  });
  const [errosCartao, setErrosCartao] = useState({});
  const [pagamentoProcessando, setPagamentoProcessando] = useState(false);

  const formatarPreco = (preco) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(preco);
  };

  const gerarChavePix = () => {
    const chars = '0123456789';
    let chave = '';
    for (let i = 0; i < 32; i++) {
      chave += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return chave;
  };

  const valorTotal = produto.preco * (parcelas > 1 ? 1.025 : 1);

  const validarNumeroCartao = (numero) => {
    const numeros = numero.replace(/\s/g, '');
    if (!/^\d{13,19}$/.test(numeros)) return false;
    
    let soma = 0;
    let alternate = false;
    
    for (let i = numeros.length - 1; i >= 0; i--) {
      let n = parseInt(numeros.charAt(i), 10);
      if (alternate) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      soma += n;
      alternate = !alternate;
    }
    
    return soma % 10 === 0;
  };

  const validarValidade = (validade) => {
    const [mes, ano] = validade.split('/');
    if (!mes || !ano) return false;
    
    const mesNum = parseInt(mes, 10);
    const anoNum = parseInt('20' + ano, 10);
    
    if (mesNum < 1 || mesNum > 12) return false;
    
    const dataAtual = new Date();
    const dataValidade = new Date(anoNum, mesNum);
    
    return dataValidade > dataAtual;
  };

  const validarCVV = (cvv) => {
    return /^\d{3,4}$/.test(cvv);
  };

  const formatarNumeroCartao = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const formatarValidade = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleCartaoChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;
    
    if (name === 'numero') formattedValue = formatarNumeroCartao(value);
    if (name === 'validade') formattedValue = formatarValidade(value);
    if (name === 'cvv') formattedValue = value.replace(/[^0-9]/g, '').substring(0, 4);
    
    setCartao(prev => ({ ...prev, [name]: formattedValue }));
    
    if (errosCartao[name]) {
      setErrosCartao(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validarCartao = () => {
    const novosErros = {};
    
    if (!cartao.numero.trim()) {
      novosErros.numero = 'Número do cartão é obrigatório';
    } else if (!validarNumeroCartao(cartao.numero)) {
      novosErros.numero = 'Número do cartão inválido';
    }
    
    if (!cartao.nome.trim()) {
      novosErros.nome = 'Nome do titular é obrigatório';
    }
    
    if (!cartao.validade.trim()) {
      novosErros.validade = 'Data de validade é obrigatória';
    } else if (!validarValidade(cartao.validade)) {
      novosErros.validade = 'Data de validade inválida ou expirada';
    }
    
    if (!cartao.cvv.trim()) {
      novosErros.cvv = 'CVV é obrigatório';
    } else if (!validarCVV(cartao.cvv)) {
      novosErros.cvv = 'CVV inválido';
    }
    
    setErrosCartao(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const processarPagamento = () => {
    if (metodoPagamento === 'cartao') {
      if (!validarCartao()) return;
    }
    
    setPagamentoProcessando(true);
    
    setTimeout(() => {
      setPagamentoProcessando(false);
      onConfirmar({
        produto,
        metodoPagamento,
        valor: valorTotal,
        parcelas: metodoPagamento === 'cartao' ? parcelas : 1,
        dadosCartao: metodoPagamento === 'cartao' ? { ...cartao, numero: '****' + cartao.numero.slice(-4) } : null
      });
    }, 2000);
  };

  const opcoesParcelas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
        
        <div className="payment-header">
          <h2>💳 Finalizar Compra</h2>
          <button className="payment-fechar" onClick={onFechar}>×</button>
        </div>

        <div className="payment-content">
          
          <div className="payment-produto">
            <img src={produto.imagem} alt={produto.nome} />
            <div className="produto-info">
              <h3>{produto.nome}</h3>
              <p className="vendedor-nome">Vendido por: {produto.vendedor?.nome}</p>
            </div>
          </div>

          
          <div className="payment-methods">
            <h3>Forma de Pagamento</h3>
            
            <div className="method-options">
              <button 
                className={`method-btn ${metodoPagamento === 'pix' ? 'active' : ''}`}
                onClick={() => setMetodoPagamento('pix')}
              >
                <span className="method-icon">🏧</span>
                <span className="method-name">PIX</span>
                <span className="method-badge">10% OFF</span>
              </button>
              
              <button 
                className={`method-btn ${metodoPagamento === 'cartao' ? 'active' : ''}`}
                onClick={() => setMetodoPagamento('cartao')}
              >
                <span className="method-icon">💳</span>
                <span className="method-name">Cartão</span>
              </button>
              
              <button 
                className={`method-btn ${metodoPagamento === 'boleto' ? 'active' : ''}`}
                onClick={() => setMetodoPagamento('boleto')}
              >
                <span className="method-icon">📄</span>
                <span className="method-name">Boleto</span>
              </button>
            </div>
          </div>

          
          <div className="payment-details">
            {metodoPagamento === 'pix' && (
              <div className="pix-payment">
                <div className="pix-qrcode">
                  <div className="qrcode-placeholder">
                    <div className="qrcode-box">
                      
                      <svg viewBox="0 0 100 100" className="qrcode-svg">
                        <rect fill="#000" x="10" y="10" width="20" height="20"/>
                        <rect fill="#000" x="70" y="10" width="20" height="20"/>
                        <rect fill="#000" x="10" y="70" width="20" height="20"/>
                        <rect fill="#000" x="40" y="40" width="20" height="20"/>
                        <rect fill="#000" x="15" y="15" width="10" height="10"/>
                        <rect fill="#000" x="75" y="15" width="10" height="10"/>
                        <rect fill="#000" x="15" y="75" width="10" height="10"/>
                        <rect fill="#000" x="45" y="45" width="10" height="10"/>
                      </svg>
                    </div>
                    <p className="qrcode-text">Escaneie o QR Code</p>
                  </div>
                </div>
                <div className="pix-info">
                  <p className="pix-chave">Chave PIX:</p>
                  <div className="pix-chave-valor">
                    {gerarChavePix()}
                  </div>
                  <p className="pix-instrucao">
                    Copie a chave acima e faça o pagamento em seu aplicativo bancário
                  </p>
                </div>
              </div>
            )}

            {metodoPagamento === 'cartao' && (
              <div className="cartao-payment">
                <div className="cartao-form">
                  <div className="form-grupo">
                    <label>Número do Cartão</label>
                    <input
                      type="text"
                      name="numero"
                      value={cartao.numero}
                      onChange={handleCartaoChange}
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                      className={errosCartao.numero ? 'input-erro' : ''}
                    />
                    {errosCartao.numero && <span className="erro-msg">{errosCartao.numero}</span>}
                  </div>
                  
                  <div className="form-grupo">
                    <label>Nome do Titular</label>
                    <input
                      type="text"
                      name="nome"
                      value={cartao.nome}
                      onChange={handleCartaoChange}
                      placeholder="Nome como está no cartão"
                      className={errosCartao.nome ? 'input-erro' : ''}
                    />
                    {errosCartao.nome && <span className="erro-msg">{errosCartao.nome}</span>}
                  </div>
                  
                  <div className="form-linha">
                    <div className="form-grupo">
                      <label>Validade</label>
                      <input
                        type="text"
                        name="validade"
                        value={cartao.validade}
                        onChange={handleCartaoChange}
                        placeholder="MM/AA"
                        maxLength={5}
                        className={errosCartao.validade ? 'input-erro' : ''}
                      />
                      {errosCartao.validade && <span className="erro-msg">{errosCartao.validade}</span>}
                    </div>
                    
                    <div className="form-grupo">
                      <label>CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={cartao.cvv}
                        onChange={handleCartaoChange}
                        placeholder="123"
                        maxLength={4}
                        className={errosCartao.cvv ? 'input-erro' : ''}
                      />
                      {errosCartao.cvv && <span className="erro-msg">{errosCartao.cvv}</span>}
                    </div>
                  </div>
                </div>
                
                <div className="parcelas-section">
                  <label>Parcelas</label>
                  <select 
                    value={parcelas} 
                    onChange={(e) => setParcelas(parseInt(e.target.value))}
                    className="parcelas-select"
                  >
                    {opcoesParcelas.map(num => (
                      <option key={num} value={num}>
                        {num}x de {formatarPreco((produto.preco * (num > 1 ? 1.025 : 1)) / num)}
                        {num > 1 ? ' com juros' : ' sem juros'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {metodoPagamento === 'boleto' && (
              <div className="boleto-payment">
                <div className="boleto-info">
                  <p>Gerando boleto bancário...</p>
                  <p className="boleto-vencimento">Vencimento em 3 dias úteis</p>
                </div>
              </div>
            )}
          </div>

          
          <div className="payment-total">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>{formatarPreco(produto.preco)}</span>
            </div>
            {metodoPagamento === 'cartao' && parcelas > 1 && (
              <div className="total-row juros">
                <span>Juros (2.5%):</span>
                <span>{formatarPreco(produto.preco * 0.025)}</span>
              </div>
            )}
            {metodoPagamento === 'pix' && (
              <div className="total-row desconto">
                <span>Desconto PIX:</span>
                <span>-{formatarPreco(produto.preco * 0.1)}</span>
              </div>
            )}
            <div className="total-row final">
              <span>Total:</span>
              <span>{formatarPreco(
                metodoPagamento === 'pix' 
                  ? produto.preco * 0.9 
                  : valorTotal
              )}</span>
            </div>
          </div>

          
          <button 
            className={`btn-confirmar ${pagamentoProcessando ? 'processando' : ''}`}
            onClick={processarPagamento}
            disabled={pagamentoProcessando}
          >
            {pagamentoProcessando ? (
              <>
                <span className="spinner"></span>
                Processando...
              </>
            ) : (
              <>✓ Confirmar Pagamento</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentScreen;
