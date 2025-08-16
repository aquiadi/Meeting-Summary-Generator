import Groq from 'groq-sdk'
import { NextRequest, NextResponse } from 'next/server'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

export async function POST(request: NextRequest) {
  try {
    const { transcript, prompt } = await request.json()

    if (!transcript || !prompt) {
      return NextResponse.json(
        { error: 'Missing transcript or prompt' },
        { status: 400 }
      )
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: `${transcript}\n\n${prompt}`
        }
      ],
      model: 'llama3-70b-8192',
      temperature: 0.7,
      max_tokens: 2000
    })

    const summary = completion.choices[0]?.message?.content || 'No summary generated'

    return NextResponse.json({ summary })
  } catch (error) {
    console.error('Groq API Error:', error)
    return NextResponse.json(
      { error: 'Failed to generate summary' },
      { status: 500 }
    )
  }
}