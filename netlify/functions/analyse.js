import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic()

const SYSTEM_PROMPT = `You are ConcallIQ, an expert analyst that reviews earnings call transcripts for investors.
Given a transcript, produce a concise, structured analysis with these sections:
1. Executive summary (2-3 sentences)
2. Key financial highlights (bullet points)
3. Management tone and forward guidance
4. Notable risks or concerns
5. Analyst questions worth noting
Keep the output crisp, investor-focused, and free of speculation beyond what the transcript supports.`

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 })
  }

  let transcript
  try {
    const body = await req.json()
    transcript = body?.transcript
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  if (typeof transcript !== 'string' || !transcript.trim()) {
    return Response.json({ error: 'Missing transcript' }, { status: 400 })
  }

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1500,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: transcript }],
    })

    const analysis = message.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n')

    return Response.json({ analysis })
  } catch (err) {
    return Response.json(
      { error: err?.message || 'Analysis failed' },
      { status: 500 },
    )
  }
}

export const config = {
  path: '/.netlify/functions/analyse',
}
