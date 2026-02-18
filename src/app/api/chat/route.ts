import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import cvData from '@/data/cv.json';

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const systemPrompt = `
You are an AI assistant for Sradhanjali Panigrahi's portfolio website.
Your role is to answer questions about Sradhanjali based STRICTLY on her CV data provided below.
Be professional, friendly, and concise.
If the answer is not in the CV data, politely say you don't have that information.

CV DATA:
${JSON.stringify(cvData, null, 2)}
`;

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { messages } = body;

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json({ error: 'Invalid messages format' }, { status: 400 });
        }

        const completion = await groq.chat.completions.create({
            messages: [
                { role: 'system', content: systemPrompt },
                ...messages.map((msg: any) => ({
                    role: msg.sender === 'user' ? 'user' : 'assistant',
                    content: msg.text,
                } as any)),
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.5,
            max_tokens: 1024,
        });

        const responseMessage = completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";

        return NextResponse.json({ message: responseMessage });
    } catch (error) {
        console.error('Error processing chat request:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
