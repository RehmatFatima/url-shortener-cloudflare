export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Handle POST /shorten - create a new short URL
    if (path === "/shorten" && request.method === "POST") {
      const body = await request.json();
      const originalUrl = body.url;

      if (!originalUrl) {
        return new Response(JSON.stringify({ error: "Missing 'url' field" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      // Generate a random 6-character short code
      const shortCode = Math.random().toString(36).substring(2, 8);

      // Save to database
      await env.DB.prepare(
        "INSERT INTO urls (short_code, original_url) VALUES (?, ?)"
      )
        .bind(shortCode, originalUrl)
        .run();

      const shortUrl = `${url.origin}/${shortCode}`;

      return new Response(JSON.stringify({ shortUrl, shortCode }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Handle GET /<shortCode> - redirect to original URL
    if (path.length > 1 && request.method === "GET") {
      const shortCode = path.substring(1);

      const result = await env.DB.prepare(
        "SELECT original_url FROM urls WHERE short_code = ?"
      )
        .bind(shortCode)
        .first();

      if (result) {
        return Response.redirect(result.original_url, 302);
      } else {
        return new Response("Short URL not found", { status: 404 });
      }
    }

    // Default response for GET /
    return new Response(
      "URL Shortener API is running. POST to /shorten with {\"url\": \"...\"} to create a short link.",
      { status: 200 }
    );
  },
};