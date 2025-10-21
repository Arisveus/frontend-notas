import React, { useState, useEffect } from 'react';
import api from '../api/Api';

const ListNotas = () => {
  const [notas, setNotas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchNotas = async () => {
    try {
      setLoading(true);
      const response = await api.get('/notas');
      setNotas(response.data);
      setError('');
    } catch (error) {
      console.error('Erro ao buscar notas:', error);
      setError('Erro ao carregar notas. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotas();
  }, []);

  if (loading) {
    return (
      <div className="list-container">
        <h2>Minhas Notas</h2>
        <div className="loading">Carregando notas...</div>
      </div>
    );
  }

  return (
    <div className="list-container">
      <h2>Minhas Notas</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      {notas.length === 0 ? (
        <div className="empty-state">
          Nenhuma nota encontrada. Crie sua primeira nota!
        </div>
      ) : (
        <div className="notas-grid">
          {notas.map((nota) => (
            <div key={nota.id} className="nota-card">
              <h3 className="nota-titulo">{nota.titulo}</h3>
              <p className="nota-texto">{nota.texto}</p>
              <div className="nota-meta">
                <span className="nota-data">
                  Criada em: {new Date(nota.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListNotas;