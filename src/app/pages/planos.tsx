// pages/planos.tsx

import React from 'react';
import { useGetPlanosByUserIdQuery } from '@/redux/services/planoApi';
import Link from 'next/link';

const MOCK_USER_ID = 'user-test-123';

const ListagemPlanosPage: React.FC = () => {
  // RTK Query Hook: Gerencia automaticamente fetching, loading, caching e re-fetching.
  const { data: planos, isLoading, error } = useGetPlanosByUserIdQuery(MOCK_USER_ID);

  if (isLoading) return <div style={{ padding: '20px' }}>Carregando Planos Salvos...</div>;
  
  if (error) return <div style={{ padding: '20px', color: 'red' }}>Erro ao carregar planos.</div>;
  
  if (!planos || planos.length === 0) return (
    <div style={{ padding: '20px' }}>
      <h1>Nenhum Plano Encontrado</h1>
      <p>Comece a gerar um plano na página inicial!</p>
      <Link href="/">← Gerar Novo Plano</Link>
    </div>
  );

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h1>📚 Meus Planos de Aula ({planos.length})</h1>
      <Link href="/">← Gerar Novo Plano</Link>
      
      <div style={{ marginTop: '20px' }}>
        {planos.map((plano) => (
          <div key={plano.id} style={{ border: '1px solid #ddd', padding: '15px', margin: '15px 0', borderRadius: '5px' }}>
            <h3>{plano.plano_resumo.titulo || plano.tema}</h3>
            <p><strong>Tema:</strong> {plano.tema}</p>
            <p><strong>Nível:</strong> {plano.nivel} | **Componente:** {plano.componente}</p>
            <p><strong>Data de Criação:</strong> {new Date(plano.data_criacao).toLocaleDateString()}</p>
            <details>
              <summary>Ver Detalhes do Plano</summary>
              <pre style={{ backgroundColor: '#eee', padding: '10px', whiteSpace: 'pre-wrap' }}>
                {JSON.stringify(plano.plano_resumo, null, 2)}
              </pre>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListagemPlanosPage;