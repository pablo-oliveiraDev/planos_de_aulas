// pages/index.tsx

import React, { useState } from 'react';
import { useGenerateAndSavePlanMutation } from '@/redux/services/planoApi';
import { LessonPlanInput } from '@/types/planoTypes';
import Link from 'next/link';

// Usuário Fixo para exemplo. Em uma aplicação real, viria do contexto de autenticação.
const MOCK_USER_ID = 'user-test-123';

const GeracaoPlanoPage: React.FC = () => {
  const [input, setInput] = useState<Omit<LessonPlanInput, 'userId'>>({
    nivel_ensino: 'Ensino Médio',
    componente: 'História',
    tema: '',
  });

  // RTK Mutation Hook: [funcaoDeExecucao, { estado, erro, dados }]
  const [generatePlan, { isLoading, error, data }] = useGenerateAndSavePlanMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.nivel_ensino && input.componente && input.tema) {
      // Executa a mutação com o payload completo
      generatePlan({ ...input, userId: MOCK_USER_ID });
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>🤖 Gerador de Planos de Aula (Gemini API)</h1>
      <Link href="/planos">→ Ver Planos Salvos</Link>
      
      <form onSubmit={handleSubmit} style={{ margin: '20px 0', border: '1px solid #ccc', padding: '20px' }}>
        <h3>Detalhes da Aula</h3>
        
        <label>Nível de Ensino:</label>
        <select name="nivel_ensino" value={input.nivel_ensino} onChange={handleChange} required>
            <option value="Ensino Fundamental I">Fundamental I</option>
            <option value="Ensino Fundamental II">Fundamental II</option>
            <option value="Ensino Médio">Médio</option>
        </select>
        
        <label>Componente Curricular:</label>
        <input name="componente" value={input.componente} onChange={handleChange} placeholder="Matemática, Geografia, etc." required />
        
        <label>Tema da Aula:</label>
        <input name="tema" value={input.tema} onChange={handleChange} placeholder="A Revolução Industrial" required />

        <button type="submit" disabled={isLoading} style={{ marginTop: '10px', padding: '10px' }}>
          {isLoading ? 'Gerando Plano, aguarde...' : 'Gerar e Salvar Plano'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>❌ Erro ao gerar plano. Verifique o console e o backend.</p>}

      {data && (
        <div style={{ border: '2px solid green', padding: '15px', marginTop: '20px' }}>
          <h2>✅ Plano Gerado com Sucesso!</h2>
          <p>Título: <strong>{data.titulo}</strong></p>
          <p>Objetivo Geral: {data.objetivo_geral}</p>
          <p>O plano foi salvo no Supabase!</p>
        </div>
      )}
    </div>
  );
};

export default GeracaoPlanoPage;