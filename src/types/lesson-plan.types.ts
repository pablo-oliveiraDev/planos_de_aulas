// src/types/planoTypes.ts

// Tipos de Input para o POST (Controller/Service)
export interface LessonPlanInput {
    nivel_ensino: string;
    componente: string;
    tema: string;
    duracao: string;
    recursos: string;
    user_id: string ;

}

// Tipos de Output que a IA gera (GeneratedLessonPlan)
// Deve espelhar o JSON Schema que você usa no backend
export interface GeneratedLessonPlan {
    titulo: string;
    objetivo_geral: string;
    objetivos_especificos: string[];
    etapas_de_desenvolvimento: { 
        tempo: string; 
        descricao: string; 
        recursos_necessarios: string 
    }[];
    avaliacao: string;
}

// Tipo de DTO para a listagem (GET /api/planos)
// Inclui dados do DB + o conteúdo gerado
export interface PlanoDTO {
    id: string;
    user_id: string;
    tema: string;
    nivel: string;
    componente: string;
    data_criacao: string; // Ou 'data'
    plano_resumo: GeneratedLessonPlan;
}

// Tipos de Input para o POST (Controller/Service)
