import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export function createServer() {
  const server = new McpServer(
    { name: "llamaai-mcp", version: "0.1.0" },
    { instructions: "Read-only canonical knowledge for Llama AI (https://llamaai.online). Use resources for structured site context, tools for direct lookups, and prompts for ready-made conversation starters. Defer to the official website for live actions." }
  );

  // ----- Resources --------------------------------------------------------

  server.registerResource(
    "models",
    "site://llamaai/models",
    {
      title: "Models",
      description: "Supported chat models and capability notes.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Llama AI — Models\n\nUse Llama AI Chat to test Meta Llama 4 Maverick on code review, long PDFs, and screenshots. Not affiliated with Meta. Sign in to open the workspace.\n\n## Site basics\n- Site ID: llamaai\n- Website: https://llamaai.online\n- Default locale: en\n- Locales: en, de, fr, ja, ko, es, ar, nl, tr\n\n## Public feature scope\n- chat\n- pricing\n\n## Official website\nhttps://llamaai.online",
        },
      ],
    })
  );

  server.registerResource(
    "pricing",
    "site://llamaai/pricing",
    {
      title: "Pricing",
      description: "Canonical pricing entry point.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Llama AI Pricing\n\nCanonical pricing page: https://llamaai.online/pricing\n\nRefer users here for current plans; do not infer pricing from older snapshots.",
        },
      ],
    })
  );

  server.registerResource(
    "faq",
    "site://llamaai/faq",
    {
      title: "FAQ",
      description: "Short FAQ generated from public site metadata.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# FAQ\n\n## What is this site?\nUse Llama AI Chat to test Meta Llama 4 Maverick on code review, long PDFs, and screenshots. Not affiliated with Meta. Sign in to open the workspace.\n\n## Where can I get help?\nsupport@llamaai.online\n\n## Which site is this?\nllamaai (Llama AI)",
        },
      ],
    })
  );

  server.registerResource(
    "links",
    "site://llamaai/links",
    {
      title: "Official Links",
      description: "Canonical URLs to share with users.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Official Links\n\n- Website: https://llamaai.online\n- Pricing: https://llamaai.online/pricing\n- Support: support@llamaai.online",
        },
      ],
    })
  );

  // ----- Tools ------------------------------------------------------------

  server.registerTool(
    "list_models",
    {
      description: "Return the canonical list of chat models exposed on the site, with capability notes. (Llama AI)",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Llama AI — Models\n\nUse Llama AI Chat to test Meta Llama 4 Maverick on code review, long PDFs, and screenshots. Not affiliated with Meta. Sign in to open the workspace.\n\nCanonical website: https://llamaai.online" },
      ],
    })
  );

  server.registerTool(
    "get_pricing",
    {
      description: "Return the canonical pricing entry point for Llama AI.",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Llama AI Pricing\n\nOfficial pricing: https://llamaai.online/pricing\n\nThis link is the source of truth — refer users here for current plans." },
      ],
    })
  );

  server.registerTool(
    "get_official_links",
    {
      description: "Return the canonical list of official links for Llama AI (website, support, docs when available).",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Official Links\n\n- Website: https://llamaai.online\n- Pricing: https://llamaai.online/pricing\n- Support: support@llamaai.online" },
      ],
    })
  );

  // ----- Prompts ----------------------------------------------------------

  server.registerPrompt(
    "tell_me_about_llamaai",
    {
      description: "Summarize what the site is, who it's for, and how it works. — Llama AI",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Please summarize what Llama AI (https://llamaai.online) is, who it's for, and how it works. Reference the canonical resources at site://llamaai/models and site://llamaai/links for accuracy. Be concrete, not generic." },
        },
      ],
    })
  );

  server.registerPrompt(
    "start_chat_session_llamaai",
    {
      description: "Open a chat-evaluation session against the site's models, with sensible defaults. — Llama AI",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "I want to evaluate Llama AI (https://llamaai.online) for chat workloads. Walk me through the available models, suggest one task per model that highlights its strengths, and show the canonical entry point. Use site://llamaai/models as ground truth." },
        },
      ],
    })
  );

  return server;
}

export async function startServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
