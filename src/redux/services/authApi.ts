import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { UserLoginCredentials, AuthResponse,UserRegisterCredentials } from "@/types/authTypes";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5080/api/planos", // ajuste conforme sua API backend
  }),
  endpoints: (builder) => ({
    // LOGIN
    login: builder.mutation<AuthResponse, UserLoginCredentials>({
      query: (credentials) => ({
        url: "/signin",
        method: "POST",
        body: credentials,
      }),
    }),

    // REGISTER
    register: builder.mutation<AuthResponse, UserRegisterCredentials>({
      query: (newUser) => ({
        url: "/signup",
        method: "POST",
        body: newUser,
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
