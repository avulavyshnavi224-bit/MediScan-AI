
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

export interface PrescriptionAnalysis {
  medicationList: { name: string; dosage: string; frequency: string; duration: string }[];
  condition: string;
  summary: string;
  recommendations: string[];
  needsWorkout: boolean;
  prevention?: string[];
  cure?: string;
  cause?: string;
  dietPlan?: {
    foodToEat: string[];
    foodToAvoid: string[];
    recommendedMealSchedule: string;
  };
}

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

export const analyzePrescriptionWithGroq = async (prescriptionImage: File): Promise<PrescriptionAnalysis> => {
  try {
    const base64Image = await fileToBase64(prescriptionImage);
    const pureBase64 = base64Image.split(',')[1];

    const response = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.2-11b-vision-preview",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Analyze this medical prescription image. Extract ALL medicines present on the prescription without omitting any. Return a JSON object with: medicationList (detailed array of ALL medicines, each object with name, dosage, frequency, duration), condition (specific medical diagnosis), summary (professional medical summary), recommendations (array of actionable advice), needsWorkout (boolean), prevention (detailed array of long-term prevention strategies), cure (detailed explanation of the treatment/recovery process), cause (detailed explanation of the underlying cause/origin of the condition), and dietPlan (comprehensive object with foodToEat (detailed array with reasons), foodToAvoid (detailed array with reasons), recommendedMealSchedule (specific daily timing)). Ensure the analysis is extremely detailed, medically insightful, and includes EVERY SINGLE medication listed."
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${pureBase64}`
                }
              }
            ]
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.1
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Groq API call failed");
    }

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);
    
    return {
      medicationList: result.medicationList || [],
      condition: result.condition || "Not specified",
      summary: result.summary || "Prescription analysis completed.",
      recommendations: result.recommendations || [],
      needsWorkout: result.needsWorkout ?? true,
      prevention: result.prevention || [],
      cure: result.cure || "",
      cause: result.cause || "",
      dietPlan: result.dietPlan || {
        foodToEat: [],
        foodToAvoid: [],
        recommendedMealSchedule: ""
      }
    };
  } catch (error) {
    console.error("Error analyzing prescription with Groq:", error);
    throw error;
  }
};
