import React, { useState } from 'react';
import './RastreamentoEntrega.css';

const RastreamentoEntrega = ({ onVoltar }) => {
  const [codigoRastreamento, setCodigoRastreamento] = useState('');
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');

  // Simulação de dados de rastreamento
  const simulateTracking = (codigo) => {
    const statuses = [
      {
        status: 'Pedido confirmado',
        local: 'TechMarket',
        data: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR'),
        hora: '14:30',
        completed: true
      },
      {
        status: 'Pagamento aprovado',
        local: 'TechMarket',
        data: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR'),
        hora: '14:35',
        completed: true
      },
      {
        status: 'Produto em separação',
        local: 'Centro de Distribuição - São Paulo',
        data: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR'),
        hora: '09:15',
        completed: true
      },
      {
        status: 'Produto despachado',
        local: 'Transportadora FastShip',
        data: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR'),
        hora: '16:45',
        completed: true
      },
      {
        status: 'Em trânsito',
        local: 'Hub Regional - Fortaleza',
        data: new Date().toLocaleDateString('pt-BR'),
        hora: '08:20',
        completed: false,
        current: true
      },
      {
        status: 'Entregue',
        local: '-',
        data: '-',
        hora: '-',
        completed: false
      }
    ];

    return {
      codigo: codigo.toUpperCase(),
      produto: 'MacBook Pro 2023',
      valor: 'R$ 12.500,00',
      status: 'Em trânsito',
      historico: statuses
    };
  };

  const handleBuscar = (e) => {
    e.preventDefault();
    setErro('');
    setResultado(null);

    if (!codigoRastreamento.trim()) {
      setErro('Por favor, insira o código de rastreamento');
      return;
    }

    // Simular busca
    setTimeout(() => {
      const dados = simulateTracking(codigoRastreamento);
      setResultado(dados);
    }, 1000);
  };

  return (
    <div className="rastreamento-page">
      <div className="rastreamento-container">
        <div className="rastreamento-header">
          <button className="btn-voltar" onClick={onVoltar}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Voltar
          </button>
          <h1>📍 Localizar Entrega</h1>
          <p className="subtitle">
            Acompanhe o status da sua entrega em tempo real
          </p>
        </div>

        <div className="rastreamento-form-card">
          <form onSubmit={handleBuscar} className="rastreamento-form">
            <div className="form-group">
              <label htmlFor="codigo">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
                Código de Rastreamento
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="codigo"
                  placeholder="Ex: TM123456789BR"
                  value={codigoRastreamento}
                  onChange={(e) => setCodigoRastreamento(e.target.value)}
                />
                <button type="submit" className="btn-buscar">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                  Rastrear
                </button>
              </div>
              {erro && <span className="erro-msg">{erro}</span>}
            </div>
          </form>

          <div className="exemplo-codigo">
            <span>Exemplos para teste:</span>
            <button onClick={() => setCodigoRastreamento('TM123456789BR')}>
              TM123456789BR
            </button>
            <button onClick={() => setCodigoRastreamento('TM987654321BR')}>
              TM987654321BR
            </button>
          </div>
        </div>

        {resultado && (
          <div className="resultado-rastreamento">
            <div className="resultado-header">
              <div className="produto-info">
                <h2>{resultado.produto}</h2>
                <span className="codigo">📦 {resultado.codigo}</span>
              </div>
              <div className="valor-info">
                <span className="label">Valor</span>
                <span className="valor">{resultado.valor}</span>
              </div>
            </div>

            <div className="status-atual">
              <div className="status-icon">
                🚚
              </div>
              <div className="status-text">
                <span className="status-label">Status atual</span>
                <span className="status-value">{resultado.status}</span>
              </div>
            </div>

            <div className="historico-timeline">
              <h3>Histórico de Movimentações</h3>
              <div className="timeline">
                {resultado.historico.map((item, index) => (
                  <div 
                    key={index} 
                    className={`timeline-item ${item.completed ? 'completed' : ''} ${item.current ? 'current' : ''}`}
                  >
                    <div className="timeline-marker">
                      {item.completed ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : item.current ? (
                        <span className="current-dot">●</span>
                      ) : (
                        <span className="pending-dot">○</span>
                      )}
                    </div>
                    <div className="timeline-content">
                      <span className="timeline-status">{item.status}</span>
                      <span className="timeline-local">{item.local}</span>
                      <span className="timeline-date">
                        {item.data} {item.hora !== '-' && `às ${item.hora}`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="rastreamento-info">
          <div className="info-card">
            <div className="info-icon">📞</div>
            <h3>Precisa de ajuda?</h3>
            <p>Entre em contato com nosso suporte</p>
            <span className="contato">0800 123 4567</span>
          </div>
          <div className="info-card">
            <div className="info-icon">🕐</div>
            <h3>Horário de atendimento</h3>
            <p>Segunda a sexta-feira</p>
            <span className="contato">08h às 18h</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RastreamentoEntrega;
