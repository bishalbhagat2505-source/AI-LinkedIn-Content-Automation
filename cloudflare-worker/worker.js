
export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Use POST", { status: 405 });
    }

    const secret = request.headers.get("x-automation-key");

    if (!env.AUTOMATION_SECRET || secret !== env.AUTOMATION_SECRET) {
      return new Response("Unauthorized", { status: 401 });
    }

    try {
      const body = await request.json();
      const prompt = body.prompt;

      if (!prompt || typeof prompt !== "string") {
        return Response.json(
          { error: "A prompt is required" },
          { status: 400 }
        );
      }

      const result = await env.AI.run(
        "@cf/black-forest-labs/flux-1-schnell",
        {
          prompt,
          steps: 4
        }
      );

      const binaryString = atob(result.image);

      const imageBytes = Uint8Array.from(
        binaryString,
        (character) => character.charCodeAt(0)
      );

      return new Response(imageBytes, {
        headers: {
          "Content-Type": "image/jpeg",
          "Content-Disposition": 'inline; filename="linkedin-image.jpg"',
          "Cache-Control": "no-store"
        }
      });
    } catch (error) {
      return Response.json(
        { error: String(error) },
        { status: 500 }
      );
    }
  }
};
