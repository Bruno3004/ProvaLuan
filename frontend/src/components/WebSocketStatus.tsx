import { useWebSocket } from '../hooks/useWebSocket';

export const WebSocketStatus = () => {
  const { isConnected, lastMessage } = useWebSocket('ws://localhost:8080/ws');

  return (
    <div style={{ 
      padding: '15px', 
      border: '1px solid #ccc', 
      borderRadius: '5px',
      backgroundColor: isConnected ? '#d4edda' : '#f8d7da',
      color: isConnected ? '#155724' : '#721c24'
    }}>
      <h3>WebSocket Status</h3>
      <p>
        Conexão: <strong>{isConnected ? 'Conectado' : 'Desconectado'}</strong>
      </p>
      {lastMessage && (
        <div>
          <h4>Última mensagem:</h4>
          <pre style={{ backgroundColor: '#f5f5f5', padding: '10px', color: '#333' }}>
            {JSON.stringify(lastMessage, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};
