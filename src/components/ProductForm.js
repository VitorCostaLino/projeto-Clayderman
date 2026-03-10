import React, { useState, useEffect } from 'react';
import './ProductForm.css';
import { CATEGORIAS, CONDICOES, CIDADES } from '../services/firebase';


const ProductForm = ({ produto, onSalvar, onFechar }) => {
  const [formData, setFormData] = useState({
    nome: '',
    categoria: '',
    condicao: '',
    preco: '',
    cidade: '',
    descricao: '',
    imagem: ''
  });

  const [erros, setErros] = useState({});
  
  const [imagemPreview, setImagemPreview] = useState(null);

  useEffect(() => {
    if (produto) {
      setFormData({
        nome: produto.nome || '',
        categoria: produto.categoria || '',
        condicao: produto.condicao || '',
        preco: produto.preco ? produto.preco.toString() : '',
        cidade: produto.cidade || '',
        descricao: produto.descricao || '',
        imagem: produto.imagem || ''
      });
      if (produto.imagem) {
        setImagemPreview(produto.imagem);
      }
    }
  }, [produto]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (erros[name]) {
      setErros(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleImagemChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setErros(prev => ({
          ...prev,
          imagem: 'Por favor, selecione uma imagem válida'
        }));
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setErros(prev => ({
          ...prev,
          imagem: 'A imagem deve ter no máximo 5MB'
        }));
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setFormData(prev => ({
          ...prev,
          imagem: base64String
        }));
        setImagemPreview(base64String);
        
        if (erros.imagem) {
          setErros(prev => ({
            ...prev,
            imagem: ''
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const validarFormulario = () => {
    const novosErros = {};

    if (!formData.nome.trim()) {
      novosErros.nome = 'Nome é obrigatório';
    }

    if (!formData.categoria) {
      novosErros.categoria = 'Categoria é obrigatória';
    }

    if (!formData.condicao) {
      novosErros.condicao = 'Condição é obrigatória';
    }

    if (!formData.preco || parseFloat(formData.preco) <= 0) {
      novosErros.preco = 'Preço válido é obrigatório';
    }

    if (!formData.cidade) {
      novosErros.cidade = 'Cidade é obrigatória';
    }

    if (!formData.descricao.trim()) {
      novosErros.descricao = 'Descrição é obrigatória';
    }

    if (!formData.imagem) {
      novosErros.imagem = 'Imagem do produto é obrigatória';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    const produtoData = {
      ...formData,
      preco: parseFloat(formData.preco)
    };

    onSalvar(produtoData);
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        <div className="modal-header">
          <h2 className="modal-title">
            {produto ? '✏️ Editar Produto' : '➕ Novo Produto'}
          </h2>
          <button className="modal-fechar" onClick={onFechar}>
            ×
          </button>
        </div>

        
        <form onSubmit={handleSubmit} className="modal-form">
          
          <div className="form-grupo">
            <label htmlFor="nome">Nome do Produto *</label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              placeholder="Ex: MacBook Pro 2023"
              className={erros.nome ? 'input-erro' : ''}
            />
            {erros.nome && <span className="erro-msg">{erros.nome}</span>}
          </div>

          
          <div className="form-grupo">
            <label htmlFor="imagem">Imagem do Produto *</label>
            <input
              type="file"
              id="imagem"
              name="imagem"
              accept="image/*"
              onChange={handleImagemChange}
              className={erros.imagem ? 'input-erro' : ''}
            />
            {erros.imagem && <span className="erro-msg">{erros.imagem}</span>}
            {imagemPreview && (
              <div className="imagem-preview">
                <img src={imagemPreview} alt="Preview" />
              </div>
            )}
          </div>

          
          <div className="form-linha">
            
            <div className="form-grupo">
              <label htmlFor="categoria">Categoria *</label>
              <select
                id="categoria"
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                className={erros.categoria ? 'input-erro' : ''}
              >
                <option value="">Selecione...</option>
                {CATEGORIAS.map(cat => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
              {erros.categoria && <span className="erro-msg">{erros.categoria}</span>}
            </div>

            
            <div className="form-grupo">
              <label htmlFor="condicao">Condição *</label>
              <select
                id="condicao"
                name="condicao"
                value={formData.condicao}
                onChange={handleChange}
                className={erros.condicao ? 'input-erro' : ''}
              >
                <option value="">Selecione...</option>
                {CONDICOES.map(cond => (
                  <option key={cond.value} value={cond.value}>
                    {cond.label}
                  </option>
                ))}
              </select>
              {erros.condicao && <span className="erro-msg">{erros.condicao}</span>}
            </div>
          </div>

          
          <div className="form-linha">
            
            <div className="form-grupo">
              <label htmlFor="preco">Preço (R$) *</label>
              <input
                type="number"
                id="preco"
                name="preco"
                value={formData.preco}
                onChange={handleChange}
                placeholder="0,00"
                min="0"
                step="0.01"
                className={erros.preco ? 'input-erro' : ''}
              />
              {erros.preco && <span className="erro-msg">{erros.preco}</span>}
            </div>

            
            <div className="form-grupo">
              <label htmlFor="cidade">Cidade *</label>
              <select
                id="cidade"
                name="cidade"
                value={formData.cidade}
                onChange={handleChange}
                className={erros.cidade ? 'input-erro' : ''}
              >
                <option value="">Selecione...</option>
                {CIDADES.map(cidade => (
                  <option key={cidade} value={cidade}>
                    {cidade}
                  </option>
                ))}
              </select>
              {erros.cidade && <span className="erro-msg">{erros.cidade}</span>}
            </div>
          </div>

          
          <div className="form-grupo">
            <label htmlFor="descricao">Descrição *</label>
            <textarea
              id="descricao"
              name="descricao"
              value={formData.descricao}
              onChange={handleChange}
              placeholder="Descreva as características do produto..."
              rows="4"
              className={erros.descricao ? 'input-erro' : ''}
            />
            {erros.descricao && <span className="erro-msg">{erros.descricao}</span>}
          </div>

          
          <div className="form-botoes">
            <button type="button" className="btn-cancelar" onClick={onFechar}>
              Cancelar
            </button>
            <button type="submit" className="btn-salvar">
              {produto ? 'Salvar Alterações' : 'Publicar Produto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
