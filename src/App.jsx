import React, { useState } from 'react';
import FormNotas from './components/FormNotas';
import ListNotas from './components/ListNotas';
import './App.css';

function App() {
  const [refreshList, setRefreshList] = useState(0);

  const handleNotaCriada = () => {
    setRefreshList(prev => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Sistema de Notas</h1>
        <p>Organize suas ideias e anotações</p>
      </header>
      
      <main className="app-main">
        <div className="app-content">
          <div className="form-section">
            <FormNotas onNotaCriada={handleNotaCriada} />
          </div>
          
          <div className="list-section">
            <ListNotas key={refreshList} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;