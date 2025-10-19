// src/redux/store.ts

import { configureStore } from '@reduxjs/toolkit';
import { planoApi } from './services/planoApi';
import { authApi } from './services/authApi';
import authReducer from './slices/authSlice'; // <-- Importe o authSlice
import { useDispatch, useSelector, useStore } from 'react-redux';

export const store = configureStore({
  reducer: {
    // Reducers de APIs
    [planoApi.reducerPath]: planoApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    // Reducers de estado
    auth: authReducer, // <-- Adicione o reducer de autenticação
  },
  
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Opcional: Desabilite a verificação de serialização para evitar warnings 
      // se você usar objetos complexos no estado (como no RTK Query)
      serializableCheck: false,
    })
      .concat(planoApi.middleware)
      .concat(authApi.middleware),
});

// Tipos... (código existente)
export type AppStore = typeof store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppStore = useStore.withTypes<AppStore>();

// Novo: Custom Hook para acesso rápido ao estado de autenticação
export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectCurrentToken = (state: RootState) => state.auth.token;