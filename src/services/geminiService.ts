import { GoogleGenAI } from "@google/genai";
import { FootData, RunningStyle, ShoeRecommendation } from "../types";

const getAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined");
  }
  return new GoogleGenAI({ apiKey });
};

export async function getShoeRecommendations(
  footData: FootData,
  runningStyle: RunningStyle
): Promise<ShoeRecommendation[]> {
  const ai = getAI();
  
  const prompt = `
    Based on the following runner profile, recommend 3 specific running shoe models (including brands like Nike, Adidas, Brooks, ASICS, Saucony, HOKA).
    
    Runner Profile:
    - Foot Length: ${footData.lengthCm} cm
    - Foot Width: ${footData.widthCm} cm
    - Arch Type: ${footData.archType}
    - Weekly Distance: ${runningStyle.weeklyDistanceKm} km
    - Pace: ${runningStyle.paceMinKm} min/km
    - Landing Style: ${runningStyle.landingStyle}
    - Surface: ${runningStyle.surface}
    
    Please provide the recommendations in the following JSON format:
    [
      {
        "brand": "string (e.g., Nike, Adidas, ASICS)",
        "model": "string (Full model name)",
        "matchScore": number (0-100),
        "reason": "이미지 기반 분석 결과와 사용자의 페이스를 고려한 구체적인 추천 이유 (한국어)",
        "pros": ["상세 장점 1 (한국어)", "상세 장점 2 (한국어)"],
        "tips": ["전문가 팁 1 (한국어)", "전문가 팁 2 (한국어)"],
        "officialLink": "Official Korean product or brand URL if available, otherwise global official site",
        "imageUrl": "Search keyword for high-quality image (e.g. 'Nike Pegasus 40 front view')"
      }
    ]
    
    Make sure the recommendations are realistic and based on actual current shoe models.
    Explain the fit specifically considering their length/width and arch type.
    All text fields MUST be written in Korean.
    For officialLink, try to find the specific Korean store URL (e.g., nike.com/kr).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    // Fallback data in case of error
    return [
      {
        brand: "Nike",
        model: "Air Zoom Pegasus 40",
        matchScore: 90,
        reason: "중립 아치와 다양한 주행 페이스를 가진 러너에게 완벽한 올라운드 러닝화입니다. 뛰어난 내구성과 반응성이 특징입니다.",
        pros: ["뛰어난 완충성", "긴 수명"],
        tips: ["로드 러닝과 다양한 훈련 페이스에 적합합니다."],
        officialLink: "https://www.nike.com/kr/t/air-zoom-pegasus-40-running-shoe-8DdV4X",
        imageUrl: "Nike Air Zoom Pegasus 40 white"
      }
    ];
  }
}
