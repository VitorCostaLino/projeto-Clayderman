import React from 'react';
import './PaymentConfirmation.css';


const PaymentConfirmation = ({ dadosPagamento, onFechar }) => {
  const formatarPreco = (preco) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(preco);
  };

  const gerarNumeroPedido = () => {
    return `PED-${Date.now().toString().slice(-8)}`;
  };

  const formatarData = () => {
    return new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMetodoIcon = (metodo) => {
    switch (metodo) {
      case 'pix': return '🏧';
      case 'cartao': return '💳';
      case 'boleto': return '📄';
      default: return '💰';
    }
  };

  const getMetodoNome = (metodo) => {
    switch (metodo) {
      case 'pix': return 'PIX';
      case 'cartao': return 'Cartão de Crédito';
      case 'boleto': return 'Boleto Bancário';
      default: return metodo;
    }
  };

  const { produto, metodoPagamento, valor, parcelas } = dadosPagamento;
  const numeroPedido = gerarNumeroPedido();

  return (
    <div className="confirmation-overlay">
      <div className="confirmation-modal">
        
        <div className="confirmation-success-icon">
          <div className="success-circle">
            <span>✓</span>
          </div>
        </div>

        
        <h2 className="confirmation-title">Pagamento Aprovado!</h2>
        <p className="confirmation-subtitle">Obrigado pela sua compra</p>

        
        <div className="confirmation-pedido">
          <span className="pedido-label">Número do Pedido:</span>
          <span className="pedido-numero">{numeroPedido}</span>
        </div>

        
        <div className="confirmation-produto">
          <img src={produto.imagem} alt={produto.nome} />
          <div className="produto-detalhes">
            <h3>{produto.nome}</h3>
            <p className="produto-categoria">
              {produto.categoria === 'computadores' && '💻 Computadores'}
              {produto.categoria === 'celulares' && '📱 Celulares'}
              {produto.categoria === 'notebooks' && '🖥️ Notebooks'}
              {produto.categoria === 'pecas' && '🔧 Peças'}
            </p>
          </div>
        </div>

        
        <div className="confirmation-pagamento">
          <h3>Detalhes do Pagamento</h3>
          
          <div className="pagamento-row">
            <span className="row-label">Método:</span>
            <span className="row-value">
              {getMetodoIcon(metodoPagamento)} {getMetodoNome(metodoPagamento)}
            </span>
          </div>
          
          {metodoPagamento === 'cartao' && parcelas > 1 && (
            <div className="pagamento-row">
              <span className="row-label">Parcelas:</span>
              <span className="row-value">{parcelas}x de {formatarPreco(valor / parcelas)}</span>
            </div>
          )}
          
          <div className="pagamento-row">
            <span className="row-label">Valor Total:</span>
            <span className="row-value valor-total">{formatarPreco(valor)}</span>
          </div>
          
          <div className="pagamento-row">
            <span className="row-label">Data:</span>
            <span className="row-value">{formatarData()}</span>
          </div>
        </div>

        
        {produto.vendedor && (
          <div className="confirmation-vendedor">
            <h3>Informações do Vendedor</h3>
            <div className="vendedor-info-card">
              <div className="vendedor-row">
                <span className="vendedor-icon">🏪</span>
                <span className="vendedor-nome">{produto.vendedor.nome}</span>
              </div>
              <div className="vendedor-row">
                <span className="vendedor-label">CPF/CNPJ:</span>
                <span className="vendedor-documento">{produto.vendedor.cpfCnpj}</span>
              </div>
              <div className="vendedor-row">
                <span className="vendedor-label">Localização:</span>
                <span className="vendedor-local">
                  {produto.vendedor.endereco}, {produto.vendedor.cidade} - {produto.vendedor.estado}
                </span>
              </div>
            </div>
          </div>
        )}

        
        <p className="confirmation-mensagem">
          Um email de confirmação foi enviado com os detalhes do seu pedido.
          O vendedor será notificado e entrará em contato em breve.
        </p>

        
        <button className="btn-voltar-home" onClick={onFechar}>
          ← Voltar para Home
        </button>
      </div>
    </div>
  );
};

export default PaymentConfirmation;
