
import Link from "next/link";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Info", href: "/info" },
  { name: "Work", href: "/work" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#EEE5DA] px-5 py-6 backdrop-blur">
      <div className="flex flex-col items-center">
        <Link href="/" className="text-center">
          <h1 className="text-4xl font-black tracking-[-4px]">
            AKD
          </h1>
          <p className="mt-1 text-[8px] font-bold tracking-[3px]">
            ART KEYFRAME DESIGN
          </p>
        </Link>

        <nav className="mt-6 flex gap-8 sm:gap-14">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-xs uppercase tracking-[2px] transition hover:opacity-50"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
