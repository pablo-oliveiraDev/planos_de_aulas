// src/app/planos/page.tsx
"use client"; // ESSENCIAL para usar hooks do RTK Query

import React, { useEffect, useState } from 'react';
import { useAppSelector } from '@/redux/store';
import { useGetPlanosByUserIdQuery } from '@/redux/services/planoApi';
import Link from 'next/link';
import styles from '@/styles/ListagemPlanos.module.sass';


const ListagemPlanosPage: React.FC = () => {
 const [currentUserId, setCurrentUserId] = useState<string >('');

 useEffect(() => {
         // Acesso seguro ao localStorage
         const storedId = localStorage.getItem('userId');
         if (storedId) {
             setCurrentUserId(storedId);
         }
     }, []);
  const { data: planos, isLoading, error } = useGetPlanosByUserIdQuery(currentUserId!,{
    skip:!currentUserId,
  });

   if (!currentUserId) {
    return <div className={styles.container}>Carregando usuário...</div>;
  }
  if (isLoading) return <div className={styles.container}>Carregando Planos Salvos...</div>;
  
  if (error) return <div className={styles.container} style={{ color: 'red' }}>Erro ao carregar planos.</div>;
  
  if (!planos || planos.length === 0) return (
    <div className={styles.container}>
      <div className={styles.emptyState}>
        <h1>Nenhum Plano Encontrado</h1>
        <p>Comece a gerar um plano na página inicial!</p>
        <Link href="/" className={styles.linkBack}>← Gerar Novo Plano</Link>
      </div>
    </div>
  );

  return (
    <div className={styles.container}>
      <h1 className={styles.header}>📚 Meus Planos de Aula ({planos.length})</h1>
      <Link href="/" className={styles.linkBack}>← Gerar Novo Plano</Link>
      
      <div className={styles.list}>
        {planos.map((plano) => (
          <div key={plano.id} className={styles.planoItem}>
            <h3>{plano.plano_resumo.titulo || plano.tema}</h3>
            <p><strong>Tema:</strong> {plano.tema}</p>
            <p><strong>Nível:</strong> {plano.nivel} | <strong>Componente:</strong> {plano.componente}</p>
            <p><strong>Data de Criação:</strong> {new Date(plano.data_criacao).toLocaleDateString()}</p>
            
            <div className={styles.detailsContainer}>
                <details>
                    <summary>Ver Detalhes do Plano</summary>
                    <pre>
                        {JSON.stringify(plano.plano_resumo, null, 2)}
                    </pre>
                </details>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListagemPlanosPage;