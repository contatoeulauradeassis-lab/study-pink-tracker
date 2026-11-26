export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== "/api/test") {
      return env.ASSETS.fetch(request);
    }

    if (!env.NOTION_TOKEN) {
      return new Response(
        "NOTION_TOKEN nao configurado.",
        { status: 500 }
      );
    }

    try {
      const response = await fetch(
        "https://api.notion.com/v1/users/me",
        {
          headers: {
            "Authorization": `Bearer ${env.NOTION_TOKEN}`,
            "Notion-Version": "2025-09-03"
          }
        }
      );

      return Response.json({
        conectado: response.ok,
        status: response.status
      });

    } catch (error) {
      return new Response(
        "Erro de conexao com o Notion.",
        { status: 502 }
      );
    }
  }
};
