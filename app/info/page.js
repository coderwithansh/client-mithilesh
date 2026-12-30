import ClientPhoto from "../../components/ClientPhoto";

export const metadata = {
  title: "About",
  description:
    "Learn about Mithlesh AKD, a colorist and album designer creating thoughtful visual stories through color, composition, and detail.",
};

export default function Info() {
  const clientPhoto = "https://drive.google.com/file/d/12WxwoZJrq1q68if2gmo3twGwXB4D-IqM/view?usp=drive_link";

  return (
    <section className="mx-auto min-h-[calc(100vh-190px)] max-w-[1500px] px-[7%] py-10 sm:py-15 lg:px-[8%]">
      {/* <p className="text-[10px] font-bold tracking-[2px] text-muted">
        01 / THE CREATIVE
      </p> */}

      <h1 className="mb-12 mt-7 text-6xl font-medium leading-none tracking-[-4px] sm:mb-16 sm:text-8xl lg:text-[clamp(58px,8vw,112px)] lg:tracking-[-7px]">
        {/* About */}
        <em className="mt-2 block font-editorial font-normal">MITHLESH AKD</em>
      </h1>

      <div className="grid gap-10 border-t border-line pt-9 md:grid-cols-2 md:gap-[12%]">
        <div className="max-w-[540px] space-y-8">
          <div className="max-w-[400px]">
            <ClientPhoto
              src={clientPhoto}
              alt="Mithlesh AKD — Colorist & Album Designer"
            />
          </div>

          <div className="space-y-6  text-[25px] leading-snug sm:text-[32px] font-nature">
            <p>
              I work with colour, composition and detail to give photographs a
              character of their own.
            </p>
            <p className="text-[20px] leading-relaxed text-muted sm:text-[24px]">
              From thoughtful colour grading to carefully crafted Editorial Design, I
              focus on creating work that feels considered, cohesive and timeless.
              Every choice, from the smallest detail to the overall visual
              language, has a purpose.
            </p>
          </div>
        </div>

        <div className="grid content-start gap-7">
          <div className="border-b border-line pb-6">
            <span className="text-[10px] font-bold tracking-[2px] text-muted">
              SPECIALITIES
            </span>
            <ul className="mt-3 space-y-1 text-2xl font-nature">
              <li>Colorist</li>
              <li>Editorial Designer</li>
              <li>Visual Storyteller</li>
            </ul>
          </div>

          <div className="border-b border-line pb-6">
            <span className="text-[10px] font-bold tracking-[2px] text-muted">
              EXPERIENCE
            </span>
            <h2 className="mt-3 text-2xl font-nature">5+ Years</h2>
            <p className="mt-2 max-w-md text-sm leading-7 text-muted font-nature">
              Creating visuals with a focus on mood, colour and visual identity.
            </p>
          </div>

          <div className="border-b border-line pb-6">
            <span className="text-[10px] font-bold tracking-[2px] text-muted">
              MY APPROACH
            </span>
            <p className="mt-3 max-w-md text-sm leading-7 text-muted font-nature">
              For me, it&apos;s never just about making an image look beautiful
              — it&apos;s about preserving the feeling behind it.
            </p>
          </div>
        </div>
      </div>

      {/* <div className="mt-20 flex flex-col justify-between gap-2 border-t border-line pt-5 text-[10px] uppercase tracking-[2px] text-muted sm:flex-row">
        <span>MITHLESH AKD — ART KEYFRAME DESIGN</span>
        <span>COLOUR GRADING &bull; ALBUM DESIGN &bull; VISUAL STORYTELLING</span>
      </div> */}
    </section>
  );
}