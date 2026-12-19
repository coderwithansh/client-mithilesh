
import Link from "next/link";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/info" },
  { name: "Work", href: "/work" },
  { name: "Enquiry", href: "/contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#EEE5DA] px-5 py-6 backdrop-blur">
      <div className="flex flex-col items-center">
        <Link href="/" className="text-center">
          <h1 className="text-4xl font-black  tracking-[-4px]">
            AKD
          </h1>
          <p className="mt-1 text-[8px] font-bold  tracking-[3px]">
            ART KEYFRAME DESIGN
          </p>
        </Link>


        <nav className="mt-8 font-nature flex w-full items-center justify-center gap-5 sm:gap-12 md:gap-20 lg:gap-28">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="whitespace-nowrap text-[10px] sm:text-sm md:text-base uppercase tracking-[1px] sm:tracking-[2px] font-medium transition hover:opacity-50"
            >
              {item.name}
            </Link>
          ))}
        </nav>

      </div>
    </header>
  );
}
