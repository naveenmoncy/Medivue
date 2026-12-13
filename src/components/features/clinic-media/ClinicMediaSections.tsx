import { Container } from "@/components/ui/Container";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClinicGallery } from "@/components/features/clinic-media/ClinicGallery";
import { VideoComingSoon } from "@/components/features/clinic-media/VideoComingSoon";
import { VideoPlayer } from "@/components/features/clinic-media/VideoPlayer";
import type { ClinicMedia } from "@/lib/content/types";
import { toPlayableVideo } from "@/lib/content/video";
import { reveal } from "@/lib/motion";

// A clinic's video and photo gallery, supplied by the content provider. Until Medivue supplies
// approved footage and real clinic photographs, both show clearly labelled placeholders.
export function ClinicMediaSections({ clinicName, media }: { clinicName: string; media: ClinicMedia }) {
  const { video, gallery } = media;
  const playable = toPlayableVideo(video?.source);
  const hasPhotos = gallery.items.some((item) => item.image);

  return (
    <>
      {video ? (
        <Section tone="primary" watermark aria-labelledby="clinic-video-title" className="overflow-x-clip">
          <Container className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div {...reveal("up")}>
              <span aria-hidden="true" className="mv-rule mb-5" />
              <p className="mv-eyebrow mb-4 text-brand-secondary">Clinic video</p>
              <h2 id="clinic-video-title" className="text-[1.9rem] font-bold leading-[1.12] text-brand-white sm:text-4xl">
                {video.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-brand-white/85 sm:text-lg sm:leading-8">{video.description}</p>
              {media.isDemo ? (
                <p className="mt-6">
                  <DemoBadge tone="dark" label={playable ? "Demonstration video" : "Placeholder"} />
                </p>
              ) : null}
            </div>
            <div {...reveal("up", 1)}>
              {playable ? <VideoPlayer title={video.title} video={playable} poster={video.poster} /> : <VideoComingSoon title={video.title} />}
            </div>
          </Container>
        </Section>
      ) : null}

      {gallery.items.length ? (
        <Section tone="soft" watermark aria-labelledby="clinic-gallery-title">
          <Container>
            <SectionHeading
              level="h2"
              id="clinic-gallery-title"
              subtitle="Clinic gallery"
              title={`Inside ${clinicName}`}
              description={
                hasPhotos
                  ? "A look at the clinic’s spaces and facilities. Select a photo to view it larger."
                  : "Photographs of the clinic will be added here once they are supplied. Each frame below marks a photo still to come."
              }
            />
            {media.isDemo ? (
              <p className="mt-5 flex justify-center">
                <DemoBadge label="Placeholder gallery" />
              </p>
            ) : null}
            <div className="mt-10">
              <ClinicGallery clinicName={clinicName} categories={gallery.categories} items={gallery.items} />
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
