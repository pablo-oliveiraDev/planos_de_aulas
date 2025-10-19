// src/redux/services/planoApi.ts

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { LessonPlanInput, GeneratedLessonPlan, PlanoDTO } from '@/types/lesson-plan.types';

// Use a variável de ambiente para a URL da API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5080/api/planos'; 

export const planoApi = createApi({
  reducerPath: 'planosApi', // Nome do slice no store
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ['Planos'], // Tag para caching e invalidação (semelhante ao SWR)

  endpoints: (builder) => ({
    
    // 1. GET: Listar Planos por Usuário (Query)
    // Consome: GET /api/planos?userId=[ID_DO_USUARIO]
    getPlanosByUserId: builder.query<PlanoDTO[], string>({
      query: (user_id) => `/planos/${user_id}`,
      providesTags: [{ type: 'Planos', id: 'LIST' }],
    }),

    // 2. POST: Gerar e Salvar Novo Plano (Mutation)
    // Consome: POST /api/planos
    generateAndSavePlan: builder.mutation<GeneratedLessonPlan, LessonPlanInput>({
      query: (planoInput) => ({
        url: '/planos',
        method: 'POST',
        body: planoInput,
      }),
      // Após o POST ser bem-sucedido, invalida a tag 'LIST', 
      // forçando o hook 'getPlanosByUserId' a buscar dados novos.
      invalidatesTags: [{ type: 'Planos', id: 'LIST' }],
    }),
  }),
});

// Hooks gerados automaticamente para uso nos componentes
export const { useGetPlanosByUserIdQuery, useGenerateAndSavePlanMutation } = planoApi;