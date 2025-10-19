// src/components/LoginForm.tsx
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { useForm, SubmitHandler } from 'react-hook-form'; 
import { useLoginMutation } from '@/redux/services/authApi'; 
import { ApiError, UserLoginCredentials } from '@/types/authTypes'; 
import styles from '@/styles/loginForm.module.sass'; 


function isFetchBaseQueryError(error: any): error is FetchBaseQueryError {
 
  return typeof error === 'object' && error != null && 'status' in error;
}
// -------------------------------------


const LoginForm = () => {
  const [signin, { isLoading, isSuccess }] = useLoginMutation(); 
  const router = useRouter(); 
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm<UserLoginCredentials>(); 
  
  const [apiErrorMessage, setApiErrorMessage] = useState('');


  const onSubmit: SubmitHandler<UserLoginCredentials> = async (data) => {
    setApiErrorMessage('');

    try {
      await signin(data).unwrap();
      router.push('/'); 

    } catch (err) {
      if (isFetchBaseQueryError(err)) {
        
        // Verificação robusta antes de fazer o casting para ApiError
        if (
            err.data && 
            typeof err.data === 'object' && 
            'message' in err.data
        ) {
            const serverError = err.data as ApiError | any ;
            setApiErrorMessage(serverError.data.message);
        } else {
            setApiErrorMessage(`Erro de Rede ou Servidor (${err.status}): Tente novamente.`);
        }

      } else {
        setApiErrorMessage('Ocorreu um erro desconhecido durante o login.');
      }
    }finally{
      location.reload();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles['login-form']}>
      <h2 className={styles.title}>Acesso</h2>

      {/* Input de Email */}
      <div className={styles['input-group']}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register('email', { 
            required: 'O email é obrigatório.', 
            pattern: {
              value: /^\S+@\S+$/i,
              message: 'Formato de email inválido.'
            }
          })}
        />
        {errors.email && <p className={styles['error-message']}>{errors.email.message}</p>}
      </div>

      {/* Input de Senha */}
      <div className={styles['input-group']}>
        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          type="password" 
          {...register('password', { 
            required: 'A senha é obrigatória.',
            minLength: {
              value: 6,
              message: 'A senha deve ter no mínimo 6 caracteres.'
            }
          })}
        />
        {errors.senha && <p className={styles['error-message']}>{errors.senha.message}</p>}
      </div>

      {/* Mensagem de Erro da API */}
      {(apiErrorMessage && !errors.email && !errors.senha) && (
        <p className={styles['error-message']}>{apiErrorMessage}</p>
      )}

      {/* Botão de Submissão */}
      <button
        type="submit"
        disabled={isLoading}
        className={`${styles['submit-button']}${isLoading ? ' ' + styles.loading : ''}`} 
      >
        {isLoading ? 'Entrando...' : 'Login'}
      </button>

      {isSuccess && (
        <p className={styles['success-message']}>Login efetuado com sucesso!</p>
      )}

        
      <button
        onClick={() => router.push("/register")}
        className={styles.registerBtn}
      >
       <p className={styles.registerText}>Não tem uma conta ainda?</p>
      </button>
    </form>
    
  );
};

export default LoginForm;