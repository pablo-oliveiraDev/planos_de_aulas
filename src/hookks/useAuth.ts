// src/hooks/useAuth.ts

import { useSelector } from 'react-redux';
import { RootState, selectCurrentToken, selectCurrentUser } from '@/redux/store';

// Custom hook para verificar se o usuário está logado
export const useAuth = () => {
  const user = useSelector(selectCurrentUser);
  const token = useSelector(selectCurrentToken);

  return { user, token, isAuthenticated: !!token };
};