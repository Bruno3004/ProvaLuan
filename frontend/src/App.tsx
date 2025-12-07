import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { AlunosPage } from './pages/AlunosPage';
import { ProfessoresPage } from './pages/ProfessoresPage';

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
        <nav style={{ 
          backgroundColor: '#333', 
          padding: '15px', 
          marginBottom: '20px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
              Home
            </Link>
            <Link to="/alunos" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
              Alunos
            </Link>
            <Link to="/professores" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
              Professores
            </Link>
          </div>
        </nav>

        <div style={{ maxWidth: '1200px', margin: '0 auto', backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/alunos" element={<AlunosPage />} />
            <Route path="/professores" element={<ProfessoresPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
