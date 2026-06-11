import { buildProfileSystemPrompt } from "@/lib/profile-context";

const MODEL = "openai/gpt-oss-120b:free";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: "OpenRouter API key is not configured." },
      { status: 500 }
    );
  }

  let body: { messages?: ChatMessage[] };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { messages } = body;

  if (!messages?.length) {
    return Response.json({ error: "Messages are required." }, { status: 400 });
  }

  const lastMessage = messages[messages.length - 1];
  if (lastMessage.role !== "user" || !lastMessage.content.trim()) {
    return Response.json({ error: "Last message must be from the user." }, { status: 400 });
  }

  const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
      "X-Title": "Naveed Khan Portfolio",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: buildProfileSystemPrompt() },
        ...messages.slice(-10),
      ],
      stream: true,
      max_tokens: 1024,
      temperature: 0.7,
    }),
  });

  if (!upstream.ok) {
    const errorText = await upstream.text();
    console.error("OpenRouter error:", upstream.status, errorText);
    return Response.json(
      { error: "Failed to get a response from the AI model." },
      { status: upstream.status }
    );
  }

  return new Response(upstream.body, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
