import { agentProfile } from "@/lib/agent-profile"
import { absoluteUrl } from "@/lib/seo"

export const dynamic = "force-static"

export function GET() {
  return new Response(agentProfile(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      Link: `<${absoluteUrl("/agent.md")}>; rel="canonical"`,
    },
  })
}
