import { ExternalLink } from "lucide-react";
import { getButtonClassName } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramEmbeds } from "@/components/features/instagram/InstagramEmbeds";
import { InstagramIcon } from "@/components/features/instagram/InstagramIcon";
import { InstagramPlaceholder } from "@/components/features/instagram/InstagramPlaceholder";
import { getApprovedInstagramPosts, INSTAGRAM_HOMEPAGE_LIMIT, instagramProfile } from "@/lib/content/instagram-config";
import { reveal } from "@/lib/motion";

// "Follow Medivue on Instagram": a link to the official profile and, once Medivue approves them,
// individual public posts shown with Instagram's own embed. There is no automatic feed.
export function InstagramSection() {
  const posts = getApprovedInstagramPosts().slice(0, INSTAGRAM_HOMEPAGE_LIMIT);

  return (
    <section aria-labelledby="instagram-title" className="relative isolate overflow-hidden bg-brand-soft py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            level="h2"
            align="left"
            id="instagram-title"
            subtitle={`@${instagramProfile.handle}`}
            title="Follow Medivue on Instagram"
            description="News, health tips and moments from around Medivue, shared on our official Instagram profile."
          />
          <div {...reveal("up", 1)} className="shrink-0">
            <a href={instagramProfile.url} target="_blank" rel="noreferrer" className={getButtonClassName("primary")}>
              <InstagramIcon size={18} />
              Follow @{instagramProfile.handle}
              <ExternalLink aria-hidden="true" size={15} />
              <span className="sr-only">(opens Instagram in a new tab)</span>
            </a>
          </div>
        </div>
        <div {...reveal("up", 1)} className="mt-12">
          {posts.length ? <InstagramEmbeds posts={posts} /> : <InstagramPlaceholder />}
        </div>
      </Container>
    </section>
  );
}
