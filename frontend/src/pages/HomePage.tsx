import { useState } from 'react';
import { useWebSocket } from '../hooks/useWebSocket';

export const HomePage = () => {
  const { isConnected, lastMessage, sendMessage } = useWebSocket('ws://localhost:8080/ws');
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    if (message.trim() && isConnected) {
      sendMessage({ type: 'message', data: message });
      setMessage('');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Sistema de Gerenciamento Escolar</h1>
      <p>Bem-vindo ao sistema de gerenciamento escolar!</p>
      
      <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>Status WebSocket</h3>
        <p>
          Conexão: <strong style={{ color: isConnected ? 'green' : 'red' }}>
            {isConnected ? 'Conectado' : 'Desconectado'}
          </strong>
        </p>
        {lastMessage && (
          <div>
            <h4>Última mensagem recebida:</h4>
            <pre style={{ backgroundColor: '#f5f5f5', padding: '10px' }}>
              {JSON.stringify(lastMessage, null, 2)}
            </pre>
          </div>
        )}
        
        <div style={{ marginTop: '20px' }}>
          <h4>Enviar Mensagem</h4>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Digite sua mensagem..."
              disabled={!isConnected}
              style={{ 
                flex: 1, 
                padding: '8px', 
                border: '1px solid #ccc', 
                borderRadius: '4px',
                color: '#000',
                backgroundColor: '#fff'
              }}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={handleSendMessage}
              disabled={!isConnected || !message.trim()}
              style={{
                padding: '8px 16px',
                backgroundColor: isConnected ? '#007bff' : '#ccc',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: isConnected ? 'pointer' : 'not-allowed'
              }}
            >
              Enviar
            </button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h2>Funcionalidades</h2>
        <ul>
          <li>Gerenciamento completo de Alunos (CRUD)</li>
          <li>Gerenciamento completo de Professores (CRUD)</li>
          <li>Comunicação em tempo real via WebSocket</li>
        </ul>
      </div>
    </div>
  );
};
