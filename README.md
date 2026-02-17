# Cloudflare AI Chat Platform

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mehrebartar2014-lgtm/mehrbartar)

A production-ready, full-stack AI chat application built on Cloudflare Workers. Features durable chat sessions powered by AI Agents, tool calling (weather, web search, MCP integration), streaming responses, model switching, and a modern React frontend with shadcn/ui.

## ✨ Key Features

- **Multi-Session Chat Management**: Create, list, switch, rename, and delete persistent chat sessions using Durable Objects.
- **AI-Powered Conversations**: Integrated with Cloudflare AI Gateway supporting Gemini models (Flash, Pro) with OpenAI-compatible API.
- **Tool Calling**: Built-in tools for weather, web search (SerpAPI), URL fetching, and extensible MCP (Model Context Protocol) server integration.
- **Streaming Responses**: Real-time streaming for natural chat experience with fallback to non-streaming.
- **Modern UI**: Responsive design with Tailwind CSS, shadcn/ui components, dark mode, theme toggle, and session sidebar.
- **Session Persistence**: Automatic session registration, activity tracking, and cleanup.
- **Production-Ready**: Type-safe TypeScript, error handling, CORS, logging, and Cloudflare observability.

## 🛠️ Tech Stack

- **Backend**: Cloudflare Workers, Hono, Agents SDK (`@cloudflare/agents`), Durable Objects
- **Frontend**: React 18, Vite, Tailwind CSS, shadcn/ui, TanStack Query, React Router, Sonner (toasts)
- **AI/ML**: Cloudflare AI Gateway, OpenAI SDK, Gemini models
- **Tools**: SerpAPI, MCP SDK (`@modelcontextprotocol/sdk`)
- **State & Utils**: Immer, Zod (validation), Lucide icons, Framer Motion
- **Build & Deploy**: Bun, Wrangler, TypeScript 5

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh/) installed
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install/) (`bunx wrangler@latest` if needed)
- Cloudflare account with [Workers AI Gateway](https://developers.cloudflare.com/ai-gateway/) configured
- Optional: SerpAPI key for web search

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd mehrbartar-platform-dnbyrnkmn9zt15y2wjfex

# Install dependencies
bun install

# Generate Worker types
bunx wrangler types
```

### Configuration
Update `wrangler.jsonc` with your credentials:
```jsonc
{
  "vars": {
    "CF_AI_BASE_URL": "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai",
    "CF_AI_API_KEY": "{your_ai_gateway_token}",
    "SERPAPI_KEY": "{optional_serpapi_key}"
  }
}
```

Optional: Add `OPENROUTER_API_KEY` for alternative models.

## 💻 Development

```bash
# Start dev server (Workers + Vite)
bun dev

# Preview production build
bun preview

# Type check & lint
bun lint
```

- Frontend: `http://localhost:3000`
- API: `http://localhost:8787/api/*`
- Sessions persist via Durable Objects (local emulation).

**Hot Reload**: Frontend updates automatically. Backend requires `wrangler dev` restart for code changes.

**Adding Custom Routes**: Edit `worker/userRoutes.ts`.

**Extending Tools**:
- Add to `worker/tools.ts` (custom functions).
- Configure MCP servers in `worker/mcp-client.ts`.

**Custom Models**: Update `src/lib/chat.ts` `MODELS` array and use `/api/chat/{session}/model`.

## 🚀 Deployment

Deploy to Cloudflare Workers with zero-config:

```bash
# Build and deploy
bun deploy

# Or just
bunx wrangler deploy
```

- Assets served as SPA.
- Durable Objects auto-migrate via `wrangler.jsonc`.
- Custom domain: `wrangler deploy --name your-app`.
- Environment vars: Set via Cloudflare Dashboard.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mehrebartar2014-lgtm/mehrbartar)

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/sessions` | List sessions |
| `POST` | `/api/sessions` | Create session |
| `DELETE` | `/api/sessions/:id` | Delete session |
| `PUT` | `/api/sessions/:id/title` | Update title |
| `GET/POST/DELETE` | `/api/chat/:sessionId/{messages\|chat\|clear\|model}` | Chat operations |

## 🤝 Contributing

1. Fork & clone.
2. `bun install`.
3. Create feature branch.
4. `bun dev` & test.
5. PR with description.

## 🔒 Security & Limits

- Rate limiting via Cloudflare.
- Validate all inputs (Zod/TypeScript).
- Secrets in `wrangler.jsonc` or Dashboard.
- Durable Object storage: Alarms for cleanup if needed.

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.

## 🙌 Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Agents SDK](https://developers.cloudflare.com/agents/)
- [shadcn/ui](https://ui.shadcn.com/)

Built with ❤️ for Cloudflare Developers.