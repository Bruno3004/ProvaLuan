export interface Aluno {
  id_aluno?: number;
  nome_completo: string;
  data_nascimento: string;
  id_turma: number;
  nome_responsavel: string;
  telefone_responsavel: string;
  email_responsavel: string;
  informacoes_adicionais?: string;
}

export interface Professor {
  id_professor?: number;
  nome_completo: string;
  email: string;
  telefone: string;
}

export interface WebSocketMessage {
  type: string;
  data: any;
}
