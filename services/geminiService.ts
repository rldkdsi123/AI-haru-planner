
import { GoogleGenAI, Type } from "@google/genai";
import type { Task } from '../types';
import { Priority, Category } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const scheduleSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      time: {
        type: Type.STRING,
        description: "작업에 대한 예상 시간 블록 (예: '09:00 - 11:00')",
      },
      action: {
        type: Type.STRING,
        description: "수행할 특정 작업 또는 활동.",
      },
      priority: {
        type: Type.STRING,
        enum: Object.values(Priority),
        description: `작업의 우선순위. (${Object.values(Priority).join(", ")}) 중 하나여야 합니다.`,
      },
      category: {
        type: Type.STRING,
        enum: Object.values(Category),
        description: `작업의 카테고리. (${Object.values(Category).join(", ")}) 중 하나여야 합니다.`,
      },
    },
    required: ["time", "action", "priority", "category"],
  },
};

export const generateScheduleFromText = async (text: string): Promise<Task[]> => {
  try {
    const prompt = `
      당신은 유능한 일정 관리 비서입니다. 사용자가 입력한 오늘의 계획을 분석하여 시간대별 할 일 목록을 생성해주세요.
      각 할 일에 대해 시간, 행동, 우선순위, 카테고리를 추출하여 응답 스키마에 맞는 JSON 형식으로 반환해야 합니다.
      모든 할 일은 시간 순서대로 정렬해주세요.

      분석할 문장: "${text}"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: scheduleSchema,
      },
    });
    
    const jsonString = response.text.trim();
    const generatedTasks = JSON.parse(jsonString);

    if (!Array.isArray(generatedTasks)) {
        throw new Error("API 응답이 유효한 배열 형식이 아닙니다.");
    }

    return generatedTasks as Task[];
  } catch (error) {
    console.error("Gemini API 호출 중 오류 발생:", error);
    throw new Error("AI 일정 생성에 실패했습니다. 입력 내용을 확인하고 다시 시도해주세요.");
  }
};
