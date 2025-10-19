// src/app/page.tsx
"use client";

import React, { useEffect, useState } from 'react';
import { useGenerateAndSavePlanMutation } from '@/redux/services/planoApi';
import { LessonPlanInput } from '@/types/lesson-plan.types';
import { logout } from '@/redux/slices/authSlice';
import { useAppSelector } from '@/redux/store';
import Link from 'next/link';
import styles from '@/styles/GeracaoPlano.module.sass'; 
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';



const GeracaoPlanoPage: React.FC = () => {
 
    const router = useRouter();
    const dispatch = useDispatch();
   
   const [currentUserId, setCurrentUserId] = useState<string >('');
   useEffect(() => {
        // Acesso seguro ao localStorage
        const storedId = localStorage.getItem('userId');
        if (storedId) {
            setCurrentUserId(storedId);
        }
    }, [currentUserId]);

  const [input, setInput] = useState<LessonPlanInput>({
    nivel_ensino: 'Ensino Médio',
    componente: 'História',
    tema: '',
    // NOVOS VALORES INICIAIS
    duracao: '50 minutos',
    recursos: 'Lousa e giz, projetor',
    user_id: currentUserId
  });

  const [generatePlan, { isLoading, error, data }] = useGenerateAndSavePlanMutation();
 console.log(input.user_id)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUserId) {
        alert("Erro: Usuário não está logado ou ID não encontrado.");
        return; // Sai da função antes de tentar enviar
    }
    if (input.nivel_ensino && input.componente && input.tema) {
      // O input agora inclui duracao e recursos, que são enviados para a API
      generatePlan({ ...input, user_id: currentUserId });
    }
  };

  const handleLogout =  (e: React.FormEvent) => {
     e.preventDefault();
     localStorage.removeItem('authToken');     
     location.reload();
    };

  return (
    <div className={styles.container}
    suppressHydrationWarning={true}>
      

      <div className={styles.headerContainer}> {/* Usado para organizar o topo (Header + Botão) */}
            <h1 className={styles.header}>🤖 Gerador de Planos de Aula (Gemini API)</h1>
            <button 
                onClick={handleLogout} 
                className={styles.logoutButton} // <-- Estilização nova (você precisará criar essa classe no seu SASS)
            >
                Logout
            </button>
        </div>
      <Link href="/planos" className={styles.link}>
        → Ver Planos Salvos
      </Link>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <h3>Detalhes da Aula</h3>
        
        <label htmlFor="nivel_ensino">Nível de Ensino:</label>
        <select id="nivel_ensino" name="nivel_ensino" value={input.nivel_ensino} onChange={handleChange} required>
            <option value="Ensino Fundamental I">Fundamental I</option>
            <option value="Ensino Fundamental II">Fundamental II</option>
            <option value="Ensino Médio">Médio</option>
        </select>
        
        <label htmlFor="componente">Componente Curricular:</label>
        <input id="componente" name="componente" value={input.componente} onChange={handleChange} placeholder="Matemática, Geografia, etc." required />
        
        <label htmlFor="tema">Tema da Aula:</label>
        <input id="tema" name="tema" value={input.tema} onChange={handleChange} placeholder="A Revolução Industrial" required />

        {/* NOVOS CAMPOS DO FORMULÁRIO */}
        <label htmlFor="duracao">Duração (Ex: 50 minutos):</label>
        <input id="duracao" name="duracao" value={input.duracao} onChange={handleChange} placeholder="50 minutos" required />

        <label htmlFor="recursos">Recursos (Ex: Lousa e giz):</label>
        <input id="recursos" name="recursos" value={input.recursos} onChange={handleChange} placeholder="Lousa e giz, projetor" required />
        {/* FIM DOS NOVOS CAMPOS */}

        <button type="submit" disabled={isLoading} className={styles.submitButton}>
          {isLoading ? 'Gerando Plano, aguarde...' : 'Gerar e Salvar Plano'}
        </button>
      </form>

      {error && (
        <p className={styles.errorMessage}>
          ❌ Erro ao gerar plano. Verifique o console e o backend.
        </p>
      )}

      {data && (
        <div className={styles.successMessage}>
          <h2>✅ Plano Gerado com Sucesso!</h2>
          <p>Título: <strong>{data.titulo}</strong></p>
          <p>Objetivo Geral: {data.objetivo_geral}</p>
          <p>O plano foi salvo no Supabase e estará na listagem.</p>
        </div>
      )}
    </div>
  );
};

export default GeracaoPlanoPage;