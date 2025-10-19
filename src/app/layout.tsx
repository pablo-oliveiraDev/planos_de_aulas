import React from 'react';
// Use o alias @/
import StoreProvider from '@/lib/store-provider'; 
import AuthGuard from '@/components/authGuard';
import '@/styles/globals.sass';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body suppressHydrationWarning={true}> {/* ADICIONE ESTE PROPS */}
        <StoreProvider>
          <AuthGuard>
            
          {children}
          </AuthGuard>
        </StoreProvider>
      </body>
    </html>
  );
}