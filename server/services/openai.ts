import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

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
  try {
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

    const messages = [
      { role: "system", content: systemPrompt },
      ...chatHistory.slice(-10), // Keep last 10 messages for context
      { role: "user", content: userMessage }
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-5",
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
    console.error("OpenAI API error:", error);
    throw new Error("Failed to generate basketball roast: " + (error as Error).message);
  }
}
