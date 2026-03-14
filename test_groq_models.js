import { readFileSync } from 'fs';
const GROQ_API_KEY = process.env.GROQ_API_KEY;
//const GROQ_API_KEY = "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";
const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/models";

async function test() {
  try {
    const response = await fetch(GROQ_ENDPOINT, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json"
      }
    });
    
    const data = await response.json();
    console.log(data.data.map(m => m.id));
  } catch (err) {
    console.error(err);
  }
}

test();
