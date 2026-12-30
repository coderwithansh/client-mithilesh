import Link from "next/link";
import InfoPreview from "../components/InfoPreview";
import WorkPreview from "../components/WorkPreview";
import ContactPreview from "../components/ContactPreview";
import ClientPhoto from "../components/ClientPhoto";
import StorySlide from "../components/StorySlied";

export default function Home() {
  // Agar ye link empty ho ya broken ho, toh automatically random photo dikhegi
  const clientPhoto = "https://drive.google.com/file/d/12WxwoZJrq1q68if2gmo3twGwXB4D-IqM/view?usp=drive_link";

  return (
    <>
      <section className="grid min-h-[75vh] items-center gap-12 px-[8%] py-18 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col justify-center">
          {/* <p className="text-xs tracking-[4px] text-neutral-500">
            INDEPENDENT CREATIVE PORTFOLIO
          </p> */}

          <h1 className="mt-8 text-6xl font-medium font-editorial sm:text-8xl">
            Visuals that
            <br />
            <em>stay with you.</em>
          </h1>

          <p className="mt-8 max-w-lg leading-8 font-nature text-neutral-500">
            Color grading, Editorial Designer and visual storytelling.
            Crafted with detail and creativity.
          </p>

          <Link
            href="/work"
            className="mt-8 inline-block w-fit bg-black px-8 py-4 text-xs uppercase tracking-widest text-white transition hover:bg-neutral-700"
          >
            Explore Work
          </Link>
        </div>

        <div className="w-full max-w-[420px] lg:justify-self-end">
          <ClientPhoto
            src={clientPhoto}
            alt="Mithlesh AKD — Colorist & Album Designer"
          />
          {/* <p className="mt-3 text-[10px] font-bold tracking-[2px] text-neutral-500">
            MITHLESH AKD — COLORIST &amp; VISUAL STORYTELLER
          </p> */}
        </div>
      </section>
      <StorySlide />
      <InfoPreview />
      <WorkPreview />
      <ContactPreview />
    </>
  );
}