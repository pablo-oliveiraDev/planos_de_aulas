// src/redux/slices/authSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserData } from '@/types/authTypes';
import { authApi } from '../services/authApi';

// 1. Defina o tipo de estado
interface AuthState {
  user: UserData | null;
  token: string | null;
}

// 2. Estado inicial
const initialState: AuthState = {
  // Tente carregar o token do localStorage se estiver no lado do cliente
  token: typeof window !== 'undefined' ? localStorage.getItem('authToken') : null,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: UserData; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.session.access_token;      
      // Salva no localStorage para persistência entre sessões
      localStorage.setItem('authToken', action.payload.session.access_token); 
      localStorage.setItem('userId', action.payload.user.id);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      // Remove do localStorage ao fazer logout
      localStorage.removeItem('authToken'); 
      localStorage.removeItemm('userId');
    },
  },
  
  // 3. Adiciona a reação à mutação de login da RTK Query
  extraReducers: (builder) => {
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state, { payload }) => {
        // Quando o login for bem-sucedido:
        state.token = payload.session.access_token;
        state.user = payload.user;
        localStorage.setItem('authToken', payload.session.access_token);
        localStorage.setItem('userId', payload.user.id);
      }
    );
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;