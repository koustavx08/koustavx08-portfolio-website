import { LinkPreview } from "@/components/link-preview"
import { StructuredData } from "@/components/structured-data"
import { pageMetadata } from "@/lib/seo"
import { ArrowUpRight } from "lucide-react"
import { ViewSwitcher } from "@/components/view-switcher"
import { Section } from "@/components/section"
import { DATA } from "@/data/resume"
import { getPosts } from "@/lib/medium"

export const metadata = pageMetadata("/blog")

const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" })

export default async function BlogPage() {
  const posts = await getPosts(DATA.handle)

  return (
    <>
      <Section title="Blog" aside="from my notebook" note="Notes on Web3, hackathons and building software, from my Medium blog.">
        {posts.length === 0 ? (
          <p className="text-[15px] text-muted-foreground">
            Couldn&apos;t reach Medium right now. Read everything on{" "}
            <LinkPreview href={`https://medium.com/@${DATA.handle}`} className="font-medium text-foreground underline underline-offset-[3px]">
              medium.com/@{DATA.handle}
            </LinkPreview>
            .
          </p>
        ) : (
          <ViewSwitcher>
            {posts.map((post) => (
              <li key={post.url} className="min-w-0">
                <LinkPreview
                  href={post.url}
                  preview={{ title: post.title, detail: post.excerpt, image: post.cover }}
                  className="group block rounded-xl group-data-[layout=list]/view:flex group-data-[layout=list]/view:gap-4 group-data-[layout=list]/view:py-4 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {post.cover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.cover}
                      alt=""
                      width={640}
                      height={360}
                      className="mb-3 aspect-video w-full shrink-0 rounded-xl bg-muted object-cover group-data-[layout=list]/view:size-20"
                    />
                  )}
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium leading-snug text-pretty group-hover:text-taxi-ink">
                      {post.title}
                      <ArrowUpRight
                        className="ml-1 inline size-3.5 -translate-y-px text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-taxi-ink"
                        aria-hidden
                      />
                    </h3>
                    {post.excerpt && (
                      <p className="mt-1 line-clamp-3 max-w-[64ch] text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                    )}
                    <p className="mt-2 text-[13px] [overflow-wrap:anywhere] text-muted-foreground tabular-nums">
                      {day.format(new Date(post.date))} · {post.minutes} min read
                      {post.tags.length > 0 && <span className="hidden sm:inline"> · {post.tags.slice(0, 3).map((t) => `#${t}`).join(" ")}</span>}
                    </p>
                  </div>
                </LinkPreview>
              </li>
            ))}
          </ViewSwitcher>
        )}
      </Section>
      <StructuredData path="/blog" posts={posts} />
    </>
  )
}
