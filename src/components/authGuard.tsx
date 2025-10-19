// src/components/AuthGuard.tsx
'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/hookks/useAuth';

interface AuthGuardProps {
  children: React.ReactNode;
}

// Lista de rotas públicas que não requerem autenticação
const publicRoutes = ['/login', '/register']; 

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const { isAuthenticated, token } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const isPublicRoute = publicRoutes.includes(pathname);
  const isLoading = token === null && !isAuthenticated; // Estado inicial enquanto o token é verificado

  useEffect(() => {
    // 1. Se estiver numa rota pública e estiver logado, redireciona para a home
    if (isPublicRoute && isAuthenticated) {
     return router.replace('/'); 
    } 
    
    // 2. Se estiver numa rota privada e NÃO estiver logado, redireciona para o login
    else if (!isPublicRoute && !isAuthenticated) {
      return router.replace('/login');
    }

    // 3. Se estiver em uma rota privada e o token ainda está sendo carregado, mostra um loader
  }, [isAuthenticated, isPublicRoute, router, pathname, token]);

  // Se estiver carregando ou numa rota privada sem autenticação, não renderiza o conteúdo
  if (isLoading && (!isPublicRoute && !isAuthenticated)) {
    // Retorna um loader simples enquanto o redirecionamento acontece
    return (
        <div className="flex justify-center items-center h-screen">
            <p>A carregar autenticação...</p>
        </div>
    ); 
  }

  // Renderiza o conteúdo da rota
  return <>{children}</>;
};

export default AuthGuard;