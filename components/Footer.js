
import { MdAddIcCall } from "react-icons/md";
import { IoLogoInstagram } from "react-icons/io5";
import { BiLogoGmail } from "react-icons/bi";

export default function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-6 border-t border-line px-[6.2%] py-6 text-[10px] tracking-wider text-muted sm:flex-row sm:items-center">

      {/* Copyright */}
      <div className="flex flex-col gap-2">
        <span className="font-nature text-center">
          AKD — Art Keyframe Design
        </span>

        <span className="font-nature">
          <a
            href="https://ansh-portfolio-75.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-blue-600 hover:opacity-70"
          >
            © {new Date().getFullYear()} Ansh Kumar Dewangan. All Rights Reserved.
          </a>
        </span>
      </div>

      {/* Social Links */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 uppercase text-ink">

        <a
          href="https://www.instagram.com/mithlesh_akd_/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-opacity hover:opacity-50"
        >
          <IoLogoInstagram size={18} />
          Instagram
        </a>

        <a
          href="mailto:hello@akd.com"
          className="inline-flex items-center gap-2 transition-opacity hover:opacity-50"
        >
          <BiLogoGmail size={18} />
          Email
        </a>

        {/* <a
          href="tel:+917440494243"
          className="inline-flex items-center gap-2 transition-opacity hover:opacity-50"
        >
          <MdAddIcCall size={18} />
          Call
        </a> */}

        <a
          href="https://wa.me/917898722721"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-opacity hover:opacity-50"
        >
          <MdAddIcCall size={18} />
          WhatsApp
        </a>

      </div>
    </footer>
  );
}
