
import OpenAI from 'openai';
import 'dotenv/config';

const client = new OpenAI(); // Reads OPENAI_API_KEY from .env

const model = process.env.OPENAI_MODEL ?? 'gpt-4o';

export async function askLLM(
    prompt: string,
    system = 'You are a senior QA automation engineer.'
): Promise<string> {

    const res = await client.chat.completions.create({
        model,
        temperature: 0.2, // Low = more repeatable answers

        messages: [
            { role: 'system', content: system },
            { role: 'user', content: prompt },
        ],
    });

    return res.choices[0].message.content ?? '';
}

// Ask for JSON and parse it safely
export async function askJSON<T>(prompt: string): Promise<T> {

    const raw = await askLLM(
        `${prompt}\n\nReturn ONLY valid JSON. No markdown fences.`
    );

    const clean = raw.replace(/^```json|```$/g, '').trim();

    return JSON.parse(clean) as T;
}
