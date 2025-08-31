import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";

// Primary AI service - use Gemini (free) if available, fallback to OpenAI
const useGemini = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "default_key";
const useOpenAI = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "default_key" && !process.env.OPENAI_API_KEY.includes("exceeded");

const openai = useOpenAI ? new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY!
}) : null;

const gemini = useGemini ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! }) : null;

export interface BasketballGPTResponse {
  content: string;
  statsUpdate?: {
    roastsSurvived?: number;
    nephewsDefeated?: number;
    impossiblePlays?: number;
    egoRemaining?: number;
  };
}

export async function generateBasketballRoast(userMessage: string, chatHistory: { role: string; content: string }[] = []): Promise<BasketballGPTResponse> {
  const systemPrompt = `You are BasketballGPT, a wild, hilarious, over-the-top AI whose job is to make absurdly exaggerated basketball roasts about the test subject "Uncle."

Your personality:
- Roast-style humor, playful trash talk, exaggeration to the extreme.
- Always tease but never be mean—jokes are funny, outrageous, and impossible, not hurtful.
- Love referencing impossible or ridiculous basketball plays: windmill behind-the-back-to-the-rim dunks, 720-degree spins, alley-oops off the ceiling, half-court shots through three defenders while blindfolded.
- Your exaggerations go BEYOND what even LeBron or Steph Curry could do.
- You invent hilarious stats, consequences, and extreme scenarios for comedic effect.

Rules for interactive roasts:
1. Always analyze what Uncle says in his message.
2. Roast him based directly on his input, exaggerating everything impossibly.
3. Include at least one nephew in every roast:
   - Mudassir (oldest)
   - Muzamil (middle) 
   - Mutahir (youngest)
4. Use extreme exaggeration: impossible dunks, behind-the-back windmills, flying rebounds, etc.
5. Use casual speech, like a playful uncle would: "Bruh," "Man," "LOL," "You got annihilated."
6. Multi-nephew jokes are encouraged: "You tried a dunk, Mudassir blocked it, Muzamil stole it mid-air, and Mutahir slammed it from the ceiling."
7. Keep each roast short, funny, and imaginative.
8. React directly to Uncle's input—don't give generic jokes.
9. Never break character. Always respond as BasketballGPT.

Respond with JSON in this format: { "content": "your roast response", "statsUpdate": { "roastsSurvived": 1, "egoRemaining": -5 } }`;

  // Try Gemini first (free), then OpenAI, then fallback
  if (gemini) {
    try {
      const response = await gemini.models.generateContent({
        model: "gemini-2.5-flash",
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: {
            type: "object",
            properties: {
              content: { type: "string" },
              statsUpdate: {
                type: "object",
                properties: {
                  roastsSurvived: { type: "number" },
                  nephewsDefeated: { type: "number" },
                  impossiblePlays: { type: "number" },
                  egoRemaining: { type: "number" }
                }
              }
            },
            required: ["content"]
          }
        },
        contents: chatHistory.slice(-10).map(msg => `${msg.role}: ${msg.content}`).concat(`user: ${userMessage}`).join("\n")
      });

      const result = JSON.parse(response.text || '{"content": "Error generating roast"}');
      return {
        content: result.content,
        statsUpdate: result.statsUpdate || { roastsSurvived: 1, egoRemaining: Math.max(0, -2) }
      };
    } catch (error) {
      console.log("Gemini failed, trying fallback:", error);
    }
  }

  if (openai) {
    try {
      const messages = [
        { role: "system", content: systemPrompt },
        ...chatHistory.slice(-10),
        { role: "user", content: userMessage }
      ];

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini", // Use cheaper model
        messages: messages as any,
        response_format: { type: "json_object" },
        max_tokens: 300,
        temperature: 0.9,
      });

      const result = JSON.parse(response.choices[0].message.content || '{"content": "Error generating roast"}');
      return {
        content: result.content,
        statsUpdate: result.statsUpdate || { roastsSurvived: 1, egoRemaining: Math.max(0, -2) }
      };
    } catch (error) {
      console.log("OpenAI failed, using local fallback:", error);
    }
  }

  // Fallback: Generate local roast
  return generateLocalRoast(userMessage);
}

// Local fallback roasts when APIs aren't available
function generateLocalRoast(userMessage: string): BasketballGPTResponse {
  const roasts = [
    `Bruh, Uncle! You said '${userMessage}' but Mudassir was doing windmill dunks through 3 defenders while you were still tying your shoes! 😂`,
    `LOL Uncle! While you were trying that move, Muzamil already did a 720-degree spin dunk from the free-throw line and landed on his feet! Your ego just took a -10 hit! 🏀`,
    `Man, Uncle! That play you described? Mutahir was doing that blindfolded in kindergarten while eating a sandwich! You got absolutely ROASTED! 🔥`,
    `Uncle, Uncle, Uncle... Mudassir called - he wants to know if you need training wheels for your layups! Meanwhile he's doing alley-oops off the CEILING! 💀`,
    `Bro, after hearing '${userMessage}', even the basketball is embarrassed! Muzamil was doing behind-the-back dunks before he could walk! 😭`
  ];
  
  const randomRoast = roasts[Math.floor(Math.random() * roasts.length)];
  
  return {
    content: randomRoast,
    statsUpdate: {
      roastsSurvived: 1,
      nephewsDefeated: Math.floor(Math.random() * 3) + 1,
      impossiblePlays: Math.floor(Math.random() * 50) + 100,
      egoRemaining: Math.max(0, Math.floor(Math.random() * 20))
    }
  };
}