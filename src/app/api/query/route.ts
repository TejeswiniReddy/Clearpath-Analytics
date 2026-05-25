// src/app/api/query/route.ts
// Server-side API route — Anthropic key never exposed to client

import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';
import { buildSystemPrompt } from '@/lib/ai-system-prompt';
import type { QueryRequest, QueryResponse } from '@/lib/types';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body: QueryRequest = await req.json();

    if (!body.question?.trim()) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: buildSystemPrompt(),
      messages: [
        {
          role: 'user',
          content: body.question.trim(),
        },
      ],
    });

    const answerBlock = message.content.find((b) => b.type === 'text');
    const answer = answerBlock?.type === 'text' ? answerBlock.text : 'No response generated.';

    const response: QueryResponse = { answer };
    return NextResponse.json(response);
  } catch (error) {
    console.error('[/api/query] Error:', error);
    return NextResponse.json(
      { error: 'Failed to process query. Check server logs.' },
      { status: 500 }
    );
  }
}
