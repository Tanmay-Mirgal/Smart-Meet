import { SectionHeading } from "@/components/home/section-heading";

/**
 * Project walkthrough video, shown right under the hero.
 * `preload="none"` keeps the 17 MB file from loading until someone presses play;
 * the poster is the only thing fetched up front.
 */
export function Walkthrough() {
  return (
    <section
      id="walkthrough"
      aria-labelledby="walkthrough-title"
      className="mx-auto max-w-6xl px-4 pt-4 pb-20 sm:px-6 lg:pb-28"
    >
      <SectionHeading
        eyebrow="Watch the walkthrough"
        title={
          <span id="walkthrough-title">
            One sentence, <span className="text-brand-gradient">from the call to a task</span>
          </span>
        }
        description="What Meetup is, why it was built, who it helps, the tech stack and the system design, in under four minutes."
      />

      <div className="relative mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-2 shadow-[0_30px_80px_-30px] shadow-primary/40 sm:p-3">
        <video
          className="aspect-video w-full rounded-2xl bg-black"
          controls
          playsInline
          preload="none"
          poster="/media/meetup-walkthrough-poster.jpg"
          aria-label="Meetup project walkthrough, 3 minutes 55 seconds"
        >
          <source src="/media/meetup-walkthrough.mp4" type="video/mp4" />
          <track
            kind="captions"
            srcLang="en"
            label="English"
            src="/media/meetup-walkthrough.en.vtt"
            default
          />
          Your browser can&apos;t play this video.{" "}
          <a href="/media/meetup-walkthrough.mp4">Download it instead.</a>
        </video>
      </div>
    </section>
  );
}
