import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const { prompt } = await request.json();
  const message = buildAnswer(prompt || "your question");

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      const chunks = message.match(/.{1,80}/g) || [];
      chunks.forEach((chunk, index) => {
        setTimeout(() => controller.enqueue(encoder.encode(chunk + " ")), 80 * index);
      });
      setTimeout(() => controller.close(), 80 * chunks.length + 10);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}

function buildAnswer(question: string) {
  return `Here is a simple, beginner-friendly plan for: ${question}.
1) Assess what you have. Note materials, tools, and safety concerns.
2) Do the safest quick fix first. Turn off water/power if needed.
3) Gather tools (gloves, flashlight, basic kit) and take clear photos.
4) Follow a 3-step repair: prepare area, do the fix, test it.
5) Know when to call a pro. If you see leaks, live wires, or structural issues, pause and hire a licensed contractor.
Need local pros? Use the Start Project form so contractors can reach you.`;
}
