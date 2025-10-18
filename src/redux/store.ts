// src/redux/store.ts

import { configureStore } from '@reduxjs/toolkit';
import { planoApi } from './services/planoApi';

export const store = configureStore({
  reducer: {
    // Adiciona o reducer gerado pelo RTK Query
    [planoApi.reducerPath]: planoApi.reducer,
  },
  // O middleware da API é ESSENCIAL para caching e funcionalidades do RTK Query.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(planoApi.middleware),
});

// Tipos para uso com os hooks de React-Redux
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;