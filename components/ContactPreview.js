
import Link from "next/link";

export default function ContactPreview() {
  return (
    <section className="border-t border-black/10 px-[8%] py-24">
      {/* <p className="text-xs tracking-[3px] text-neutral-500">03 / CONTACT</p> */}
      <h2 className="mt-5 text-5xl font-editorial sm:text-7xl">
        Let's <em>talk</em>
      </h2>
      <p className="mt-6 text-neutral-500 font-nature">
        Have a project in mind? Let's create something together.
      </p>
      <Link
        href="/contact"
        className="mt-8 inline-block bg-black uppercase px-8 py-4 text-xs tracking-widest text-white hover:bg-neutral-700"
      >
        Enquire Now
      </Link>
    </section>
  );
}
