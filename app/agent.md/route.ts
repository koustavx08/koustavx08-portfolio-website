import { agentProfile } from "@/lib/agent-profile"

export const dynamic = "force-static"

export function GET() {
  return new Response(agentProfile(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  })
}
