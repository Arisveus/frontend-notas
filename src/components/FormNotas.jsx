import React, { useState } from 'react';
import api from '../api/Api';

const FormNotas = ({ onNotaCriada }) => {
  const [formData, setFormData] = useState({
    titulo: '',
    texto: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.titulo.trim() || !formData.texto.trim()) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);
    
    try {
      await api.post('/notas', formData);
      setFormData({ titulo: '', texto: '' });
      onNotaCriada(); 
      alert('Nota criada com sucesso!');
    } catch (error) {
      console.error('Erro ao criar nota:', error);
      alert('Erro ao criar nota. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Nova Nota</h2>
      <form onSubmit={handleSubmit} className="nota-form">
        <div className="form-group">
          <label htmlFor="titulo">Título:</label>
          <input
            type="text"
            id="titulo"
            name="titulo"
            value={formData.titulo}
            onChange={handleChange}
            placeholder="Digite o título da nota"
            className="form-input"
            disabled={loading}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="texto">Texto:</label>
          <textarea
            id="texto"
            name="texto"
            value={formData.texto}
            onChange={handleChange}
            placeholder="Digite o conteúdo da nota"
            rows="5"
            className="form-textarea"
            disabled={loading}
          />
        </div>
        
        <button 
          type="submit" 
          className="submit-btn"
          disabled={loading}
        >
          {loading ? 'Criando...' : 'Criar Nota'}
        </button>
      </form>
    </div>
  );
};

export default FormNotas;