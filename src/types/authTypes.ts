// src/types/authTypes.ts

// 1. DADOS ENVIADOS NA REQUISIÇÃO DE LOGIN (INPUT)
export interface UserLoginCredentials {
    email: string;
    password: string;
}

export interface UserRegisterCredentials {
    nome: string;
    email: string;
    password: string;
}

// 2. DADOS DO USUÁRIO QUE VÊM NA RESPOSTA (RESPOSTA DO SERVIDOR)
export interface UserData {
    id: string;
    nome: string;
    email: string;
    access_token: string;
    token_type: string;
    // Adicione outros campos do usuário que seu backend retorna
}

// 3. ESTRUTURA COMPLETA DA RESPOSTA DE LOGIN
export interface AuthResponse {
    access_token: string;
    user: UserData;
    session:UserData
    // Opcional: tempo de expiração, etc.
}

// 4. ESTRUTURA DE ERRO DA API (Opcional, mas útil para tipar o 'error' do RTK Query)
export interface ApiError {
    status: number;
    data: {
        message: string;
        // ... outros campos de erro
    };
}