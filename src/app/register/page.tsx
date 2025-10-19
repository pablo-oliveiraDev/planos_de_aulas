"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useLoginMutation, useRegisterMutation } from "@/redux/services/authApi";
import { ApiError, UserRegisterCredentials } from "@/types/authTypes";
import styles from "@/styles/loginForm.module.sass";

// --- FUNÇÃO AUXILIAR DE TIPAGEM (com eslint desabilitado para 'any' no parâmetro) ---
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isFetchBaseQueryError(error: any): error is FetchBaseQueryError {
  // Garantimos que o objeto tem a estrutura mínima de um erro de RTK Query
  return typeof error === "object" && error != null && "status" in error;
}
// -------------------------------------

const Register = () => {
  const [signup, { isLoading, isSuccess }] = useRegisterMutation();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserRegisterCredentials>();

  const [apiErrorMessage, setApiErrorMessage] = useState("");

  const onSubmit: SubmitHandler<UserRegisterCredentials> = async (data) => {
    setApiErrorMessage("");

    try {
      await signup(data).unwrap();
      router.push("/login");
    } catch (err) {
      if (isFetchBaseQueryError(err)) {
        // Verificação robusta antes de fazer o casting para ApiError
        if (err.data && typeof err.data === "object" && "message" in err.data) {
          const serverError = err.data as ApiError | any;
          setApiErrorMessage(serverError.data.message);
        } else {
          setApiErrorMessage(
            `Erro de Rede ou Servidor (${err.status}): Tente novamente.`
          );
        }
      } else {
        setApiErrorMessage("Ocorreu um erro desconhecido durante o login.");
      }
    } finally {
      //location.reload();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles["login-form"]}>
      <h2 className={styles.title}>Acesso</h2>

      {/* Input de Email */}

      <div className={styles["input-group"]}>
        <label htmlFor="nome">Nome</label>
        <input
          id="nome"
          type="text"
          {...register("nome", {
            required: "O nome é obrigatória.",
            minLength: {
              value: 6,
              message: "O nome deve ter no mínimo 8 caracteres.",
            },
          })}
        />
        {errors.nome && (
          <p className={styles["error-message"]}>{errors.nome.message}</p>
        )}
      </div>

      <div className={styles["input-group"]}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register("email", {
            required: "O email é obrigatório.",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Formato de email inválido.",
            },
          })}
        />
        {errors.email && (
          <p className={styles["error-message"]}>{errors.email.message}</p>
        )}
      </div>

      {/* Input de Senha */}
      <div className={styles["input-group"]}>
        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          type="password"
          {...register("password", {
            required: "A senha é obrigatória.",
            minLength: {
              value: 6,
              message: "A senha deve ter no mínimo 6 caracteres.",
            },
          })}
        />
        {errors.password && (
          <p className={styles["error-message"]}>{errors.password.message}</p>
        )}
      </div>

      {/* Mensagem de Erro da API */}
      {apiErrorMessage && !errors.email && !errors.password && (
        <p className={styles["error-message"]}>{apiErrorMessage}</p>
      )}

      {/* Botão de Submissão */}
      <button
        type="submit"
        disabled={isLoading}
        className={`${styles["submit-button"]}${
          isLoading ? " " + styles.loading : ""
        }`}
      >
        {isLoading ? "Registrando..." : "Registrar"}
      </button>

      {isSuccess && (
        <p className={styles["success-message"]}>Login efetuado com sucesso!</p>
      )}
    </form>
  );
};

export default Register;
