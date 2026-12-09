import { metric } from '@vercel/functions';
import { createAgentUIStreamResponse } from 'ai';
import { portfolioAgent } from '../src/lib/portfolio-agent.ts';

export async function POST(request: Request): Promise<Response> {
  const startedAt = performance.now();
  let outcome: 'success' | 'bad_request' | 'error' = 'success';

  try {
    const body = (await request.json().catch(() => null)) as {
      messages?: unknown;
    } | null;

    if (!body || !Array.isArray(body.messages)) {
      outcome = 'bad_request';
      return Response.json(
        { error: 'Request body must include a messages array.' },
        { status: 400 },
      );
    }

    return await createAgentUIStreamResponse({
      agent: portfolioAgent,
      uiMessages: body.messages,
      abortSignal: request.signal,
    });
  } catch (error) {
    outcome = 'error';
    console.error('Portfolio AI chat handler failed:', error);
    return Response.json(
      {
        error:
          'Unable to reach the AI assistant right now. Make sure AI_GATEWAY_API_KEY (or Vercel OIDC) is configured.',
      },
      { status: 500 },
    );
  } finally {
    metric('portfolio_chat.requests', 1, { outcome });
    metric('portfolio_chat.duration_ms', performance.now() - startedAt, {
      outcome,
    });
  }
}

