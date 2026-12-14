import { MdAddIcCall } from "react-icons/md";
import { IoLogoInstagram } from "react-icons/io5";
import { BiLogoGmail } from "react-icons/bi";

export default function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-5 border-t border-line px-[6.2%] py-6 text-[10px] tracking-wider text-muted sm:flex-row sm:items-center">
      <span>© {new Date().getFullYear()} AKD — Art Keyframe Design</span>
      <div className="flex gap-7 uppercase text-ink">
        <a
          href="https://www.instagram.com/mithlesh_akd_/?__pwa=1#"
          target="_blank"
          rel="noreferrer"
          className="transition-opacity hover:opacity-50 inline-flex items-center gap-2 border-black pb-2"
        >
          <IoLogoInstagram size={18}/> Instagram
        </a>
        <a href="mailto:hello@akd.com" className="transition-opacity hover:opacity-50 inline-flex gap-2 items-center border-black pb-2">
          <BiLogoGmail size={18}/> Email
        </a>
        <a href="tel:+91 7440494243" className="transition-opacity hover:opacity-50 inline-flex gap-2items-center border-black pb-2">
          <MdAddIcCall size={18}/> call
        </a>
        <a
          href="https://wa.me/917898722721"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border-b border-black pb-2 transition-opacity hover:opacity-50"
        >
          <MdAddIcCall size={18} />
          Whatsapp
        </a>
      </div>
    </footer>
  );
}