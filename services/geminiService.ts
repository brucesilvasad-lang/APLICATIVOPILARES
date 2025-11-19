
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key should be set.
  console.warn("Chave da API Gemini não encontrada. Os recursos de IA serão desativados.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateExercisePlan = async (notes: string): Promise<string> => {
  if (!API_KEY) return "Chave da API não configurada. Não foi possível gerar o plano.";
  
  try {
    const prompt = `
      Você é um instrutor de Pilates especialista. Com base nas seguintes observações do aluno, crie um plano de aula de Pilates personalizado e seguro de 1 hora.
      O plano deve ser bem estruturado, começando com um aquecimento, passando para os exercícios principais e terminando com um desaquecimento.
      Para cada exercício, forneça uma descrição breve e clara do movimento e seu benefício.
      Formate a saída em Markdown com cabeçalhos claros para "Aquecimento", "Exercícios Principais" e "Desaquecimento".

      Observações do Aluno: "${notes}"
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating exercise plan:", error);
    return "Desculpe, não consegui gerar um plano no momento. Verifique a configuração da API e tente novamente.";
  }
};

export const generateClassDescription = async (className: string, level: string): Promise<string> => {
    if (!API_KEY) return "Chave da API não configurada. Não foi possível gerar a descrição.";

    try {
        const prompt = `
        Você é um especialista em marketing para um estúdio de Pilates moderno e sereno.
        Escreva uma descrição cativante, convidativa e breve para uma nova aula.
        A descrição deve ter cerca de 50-70 palavras e destacar os benefícios da aula.

        Nome da Aula: "${className}"
        Nível Alvo: "${level}"
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        return response.text;
    } catch (error) {
        console.error("Error generating class description:", error);
        return "Falha ao gerar a descrição.";
    }
};