import { useEffect, useState } from 'react';
import { professoresApi } from '../services/api';
import type { Professor } from '../types';

export const ProfessoresPage = () => {
  const [professores, setProfessores] = useState<Professor[]>([]);
  const [form, setForm] = useState<Professor>({
    nome_completo: '',
    email: '',
    telefone: '',
  });
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    loadProfessores();
  }, []);

  const loadProfessores = async () => {
    const data = await professoresApi.getAll();
    setProfessores(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await professoresApi.update(editingId, form);
      setEditingId(null);
    } else {
      await professoresApi.create(form);
    }
    resetForm();
    loadProfessores();
  };

  const handleEdit = (professor: Professor) => {
    setForm(professor);
    setEditingId(professor.id_professor!);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Deseja excluir este professor?')) {
      await professoresApi.delete(id);
      loadProfessores();
    }
  };

  const resetForm = () => {
    setForm({
      nome_completo: '',
      email: '',
      telefone: '',
    });
    setEditingId(null);
  };

  return (
    <div style={{ minHeight: '100vh', padding: '20px', color: '#000', backgroundColor: '#fff', maxWidth: '100%', boxSizing: 'border-box' }}>
      <h1 style={{ color: '#000', textAlign: 'center', marginBottom: '30px' }}>Gerenciamento de Professores</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '20px', backgroundColor: '#fff', borderRadius: '8px', maxWidth: '800px', margin: '0 auto 30px auto' }}>
        <h2 style={{ color: '#000' }}>{editingId ? 'Editar Professor' : 'Novo Professor'}</h2>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Nome Completo"
            value={form.nome_completo}
            onChange={(e) => setForm({ ...form, nome_completo: e.target.value })}
            required
            style={{ width: '100%', padding: '8px', color: '#000', backgroundColor: '#fff' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            style={{ width: '100%', padding: '8px', color: '#000', backgroundColor: '#fff' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="tel"
            placeholder="Telefone"
            value={form.telefone}
            onChange={(e) => setForm({ ...form, telefone: e.target.value })}
            required
            style={{ width: '100%', padding: '8px', color: '#000', backgroundColor: '#fff' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px', marginRight: '10px', color: '#000', backgroundColor: '#f0f0f0' }}>
          {editingId ? 'Atualizar' : 'Criar'}
        </button>
        {editingId && (
          <button type="button" onClick={resetForm} style={{ padding: '10px 20px', color: '#000', backgroundColor: '#f0f0f0' }}>
            Cancelar
          </button>
        )}
      </form>

      <h2 style={{ color: '#000' }}>Lista de Professores</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>ID</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>Nome Completo</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>Email</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>Telefone</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {professores.map((professor) => (
            <tr key={professor.id_professor}>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>{professor.id_professor}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>{professor.nome_completo}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>{professor.email}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>{professor.telefone}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>
                <button onClick={() => handleEdit(professor)} style={{ marginRight: '5px', color: '#000', backgroundColor: '#f0f0f0' }}>
                  Editar
                </button>
                <button onClick={() => handleDelete(professor.id_professor!)} style={{ color: '#000', backgroundColor: '#f0f0f0' }}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </div>
  );
};
