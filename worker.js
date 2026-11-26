
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (
      url.pathname !== "/api/test" &&
      url.pathname !== "/api/database-test"
    ) {
      return env.ASSETS.fetch(request);
    }

    if (!env.NOTION_TOKEN) {
      return new Response(
        "NOTION_TOKEN nao configurado.",
        { status: 500 }
      );
    }

    const headers = {
      "Authorization": `Bearer ${env.NOTION_TOKEN}`,
      "Notion-Version": "2025-09-03"
    };

    try {
      if (url.pathname === "/api/test") {
        const response = await fetch(
          "https://api.notion.com/v1/users/me",
          { headers }
        );

        return Response.json({
          conectado: response.ok,
          status: response.status
        });
      }

      if (!env.NOTION_DATABASE_ID) {
        return Response.json({
          conectado: false,
          erro: "NOTION_DATABASE_ID nao configurado"
        }, { status: 500 });
      }

      const response = await fetch(
        `https://api.notion.com/v1/databases/${env.NOTION_DATABASE_ID}`,
        { headers }
      );

      return Response.json({
        conectado: response.ok,
        status: response.status,
        tabela_encontrada: response.ok
      });

    } catch (error) {
      return new Response(
        "Erro de conexao com o Notion.",
        { status: 502 }
      );
    }
  }
};
