import { useEffect, useState } from 'react';
import { alunosApi } from '../services/api';
import type { Aluno } from '../types';

export const AlunosPage = () => {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [form, setForm] = useState<Aluno>({
    nome_completo: '',
    data_nascimento: '',
    id_turma: 1,
    nome_responsavel: '',
    telefone_responsavel: '',
    email_responsavel: '',
    informacoes_adicionais: '',
  });
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    loadAlunos();
  }, []);

  const loadAlunos = async () => {
    const data = await alunosApi.getAll();
    setAlunos(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await alunosApi.update(editingId, form);
      setEditingId(null);
    } else {
      await alunosApi.create(form);
    }
    resetForm();
    loadAlunos();
  };

  const handleEdit = (aluno: Aluno) => {
    setForm(aluno);
    setEditingId(aluno.id_aluno!);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Deseja excluir este aluno?')) {
      await alunosApi.delete(id);
      loadAlunos();
    }
  };

  const resetForm = () => {
    setForm({
      nome_completo: '',
      data_nascimento: '',
      id_turma: 1,
      nome_responsavel: '',
      telefone_responsavel: '',
      email_responsavel: '',
      informacoes_adicionais: '',
    });
    setEditingId(null);
  };

  return (
    <div style={{ minHeight: '100vh', padding: '20px', color: '#000', backgroundColor: '#fff', maxWidth: '100%', boxSizing: 'border-box' }}>
      <h1 style={{ color: '#000', textAlign: 'center', marginBottom: '30px' }}>Gerenciamento de Alunos</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '20px', backgroundColor: '#fff', borderRadius: '8px', maxWidth: '800px', margin: '0 auto 30px auto' }}>
        <h2 style={{ color: '#000' }}>{editingId ? 'Editar Aluno' : 'Novo Aluno'}</h2>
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
            type="date"
            value={form.data_nascimento}
            onChange={(e) => setForm({ ...form, data_nascimento: e.target.value })}
            required
            style={{ width: '100%', padding: '8px', color: '#000', backgroundColor: '#fff' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="number"
            placeholder="ID Turma"
            value={form.id_turma}
            onChange={(e) => setForm({ ...form, id_turma: Number(e.target.value) })}
            required
            style={{ width: '100%', padding: '8px', color: '#000', backgroundColor: '#fff' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Nome Responsável"
            value={form.nome_responsavel}
            onChange={(e) => setForm({ ...form, nome_responsavel: e.target.value })}
            required
            style={{ width: '100%', padding: '8px', color: '#000', backgroundColor: '#fff' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="tel"
            placeholder="Telefone Responsável"
            value={form.telefone_responsavel}
            onChange={(e) => setForm({ ...form, telefone_responsavel: e.target.value })}
            required
            style={{ width: '100%', padding: '8px', color: '#000', backgroundColor: '#fff' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="email"
            placeholder="Email Responsável"
            value={form.email_responsavel}
            onChange={(e) => setForm({ ...form, email_responsavel: e.target.value })}
            required
            style={{ width: '100%', padding: '8px', color: '#000', backgroundColor: '#fff' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <textarea
            placeholder="Informações Adicionais"
            value={form.informacoes_adicionais}
            onChange={(e) => setForm({ ...form, informacoes_adicionais: e.target.value })}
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

      <h2 style={{ color: '#000' }}>Lista de Alunos</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>ID</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>Nome</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>Data Nascimento</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>Responsável</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>Email</th>
            <th style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((aluno) => (
            <tr key={aluno.id_aluno}>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>{aluno.id_aluno}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>{aluno.nome_completo}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>
                {new Date(aluno.data_nascimento).toLocaleDateString()}
              </td>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>{aluno.nome_responsavel}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>{aluno.email_responsavel}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px', color: '#000' }}>
                <button onClick={() => handleEdit(aluno)} style={{ marginRight: '5px', color: '#000', backgroundColor: '#f0f0f0' }}>
                  Editar
                </button>
                <button onClick={() => handleDelete(aluno.id_aluno!)} style={{ color: '#000', backgroundColor: '#f0f0f0' }}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </div>
  );
};
