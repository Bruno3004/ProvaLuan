import type { Aluno, Professor } from '../types';

const API_URL = 'http://localhost:8080/api';

// Alunos API
export const alunosApi = {
  getAll: async (): Promise<Aluno[]> => {
    const response = await fetch(`${API_URL}/alunos`);
    return response.json();
  },

  getById: async (id: number): Promise<Aluno> => {
    const response = await fetch(`${API_URL}/alunos/${id}`);
    return response.json();
  },

  create: async (aluno: Aluno): Promise<Aluno> => {
    const response = await fetch(`${API_URL}/alunos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(aluno),
    });
    return response.json();
  },

  update: async (id: number, aluno: Aluno): Promise<Aluno> => {
    const response = await fetch(`${API_URL}/alunos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(aluno),
    });
    return response.json();
  },

  delete: async (id: number): Promise<void> => {
    await fetch(`${API_URL}/alunos/${id}`, { method: 'DELETE' });
  },
};

// Professores API
export const professoresApi = {
  getAll: async (): Promise<Professor[]> => {
    const response = await fetch(`${API_URL}/Professor`);
    return response.json();
  },

  getById: async (id: number): Promise<Professor> => {
    const response = await fetch(`${API_URL}/Professor/${id}`);
    return response.json();
  },

  create: async (professor: Professor): Promise<Professor> => {
    const response = await fetch(`${API_URL}/Professor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(professor),
    });
    return response.json();
  },

  update: async (id: number, professor: Professor): Promise<Professor> => {
    const response = await fetch(`${API_URL}/Professor/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(professor),
    });
    return response.json();
  },

  delete: async (id: number): Promise<void> => {
    await fetch(`${API_URL}/Professor/${id}`, { method: 'DELETE' });
  },
};
