
"use client";

import LoginForm from '@/components/loginForm';
import React from 'react';
import styles from '@/styles/loginForm.module.sass'; 


const LoginPage = () => {
  return (     
    <main className={styles['login-page-container']}>      
      <LoginForm />
    </main>
  );
};

export default LoginPage;