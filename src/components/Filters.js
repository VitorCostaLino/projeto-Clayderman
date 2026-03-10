import React from 'react';
import './Filters.css';
import { CATEGORIAS, CONDICOES, CIDADES } from '../services/firebase';

const Filters = ({ filtros, onFiltrar }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFiltrar({
      ...filtros,
      [name]: value
    });
  };

  const handleLimpar = () => {
    onFiltrar({
      busca: '',
      condicao: '',
      categoria: '',
      cidade: ''
    });
  };

  const hasActiveFilters = filtros.busca || filtros.condicao || filtros.categoria || filtros.cidade;

  return (
    <div className="filters-container">
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          name="busca"
          value={filtros.busca}
          onChange={handleChange}
          placeholder="Buscar produtos pelo nome..."
          className="search-input"
        />
        {filtros.busca && (
          <button 
            className="search-clear"
            onClick={() => handleChange({ target: { name: 'busca', value: '' } })}
          >
            ×
          </button>
        )}
      </div>

      <div className="filters-row">
        <div className="filter-group">
          <label>Condição</label>
          <select
            name="condicao"
            value={filtros.condicao}
            onChange={handleChange}
            className="filter-select"
          >
            <option value="">Todas</option>
            {CONDICOES.map(cond => (
              <option key={cond.value} value={cond.value}>
                {cond.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Categoria</label>
          <select
            name="categoria"
            value={filtros.categoria}
            onChange={handleChange}
            className="filter-select"
          >
            <option value="">Todas</option>
            {CATEGORIAS.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Cidade</label>
          <select
            name="cidade"
            value={filtros.cidade}
            onChange={handleChange}
            className="filter-select"
          >
            <option value="">Todas</option>
            {CIDADES.map(cidade => (
              <option key={cidade} value={cidade}>
                {cidade}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button className="btn-limpar" onClick={handleLimpar}>
            🗑️ Limpar
          </button>
        )}
      </div>
    </div>
  );
};

export default Filters;
