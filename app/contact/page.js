"use client";

import { useState } from "react";
import { IoArrowForwardCircle } from "react-icons/io5";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbyl9Lih0M2MhUwUCLT974kzuGR1FoEPKSATriHSzdJQfagwE-uFx3QhB1t_-jtkjTNM/exec";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });

    const form = event.currentTarget;
    const formData = new FormData(form);

    // JSON object Google Sheet me save karne ke liye
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      project: formData.get("project"),
      budget: formData.get("budget"),
      message: formData.get("message"),
    };

    const emailFormData = new FormData();
    emailFormData.set("access_key", "31a5b1c4-4672-4492-b315-48cf80b508cf");
    emailFormData.set("name", payload.name);
    emailFormData.set("email", payload.email);
    emailFormData.set("replyto", payload.email);
    emailFormData.set("subject", `New Portfolio Enquiry from ${payload.name}`);
    emailFormData.set("from_name", "AKD Portfolio");
    emailFormData.set(
      "message",
      [
        `Project type: ${payload.project}`,
        `Estimated budget: ${payload.budget || "Not specified"}`,
        `Message: ${payload.message}`,
      ].join("\n\n"),
    );

    try {
      // 1. Web3Forms par email bhejein
      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: emailFormData,
      });
      const result = await web3Res.json();

      if (!result.success) {
        throw new Error(result.message || "Something went wrong.");
      }

      // 2. Google Sheet me entry record karein (CORS avoid karne ke liye no-cors)
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      setStatus({
        type: "success",
        text: "Thank you! Your enquiry has been sent and recorded.",
      });
      form.reset();
    } catch (err) {
      setStatus({
        type: "error",
        text: err.message || "Failed to send enquiry. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  const fieldClass =
    "w-full border-0 border-b border-[#aaa79e] bg-transparent py-3 text-sm text-ink outline-none transition-colors placeholder:text-[#99968e] focus:border-ink";

  return (
    <section className="mx-auto min-h-[calc(100vh-190px)] max-w-[1500px] px-[7%] py-10 sm:py-15 lg:px-[8%]">
      {/* <p className="text-[10px] font-bold tracking-[2px] text-muted">03 / LET’S CONNECT</p> */}
      <h1 className="mb-6  text-6xl font-editorial font-medium leading-[0.95] tracking-[-4px] sm:text-8xl lg:text-[clamp(58px,8vw,112px)] lg:tracking-[-7px]">
        Have a project
        <br />
        <em className="font-editorial font-normal">in mind?</em>
      </h1>

      <div className="grid gap-10 border-t font-nature border-line pt-10 md:grid-cols-[0.8fr_1.2fr] md:gap-[12%]">
        <div>
          <p className="max-w-[420px] font-nature text-[27px] leading-snug">
            Tell me a little about what you’re creating. Let’s make something memorable.
          </p>
          <a
            href="mailto:hello@akd.com"
            className="mt-10 inline-flex items-center gap-2 border-b border-black pb-2 text-sm"
          >
            hello@akd.com
            <IoArrowForwardCircle size={18} />
          </a>
          <p className="p-1 text-[9px] font-bold tracking-[1.5px] text-muted">
            COLOR GRADING · EDITORIAL DESIGNER · CREATIVE DIRECTION
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-[10px] uppercase tracking-wider text-muted">
            Your name
            <input className={fieldClass} name="name" placeholder="Name" required />
          </label>
          <label className="flex flex-col gap-2 text-[10px] uppercase tracking-wider text-muted">
            Email address
            <input className={fieldClass} name="email" type="email" placeholder="you@example.com" required />
          </label>
          <label className="flex flex-col gap-2 text-[10px] uppercase tracking-wider text-muted">
            Project type
            <select className={fieldClass} name="project" defaultValue="" required>
              <option value="" disabled>Select a service</option>
              <option>Color grading</option>
              <option>Editorial Designs</option>
              <option>Other</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-[10px] uppercase tracking-wider text-muted">
            Estimated budget
            <select className={fieldClass} name="budget" defaultValue="">
              <option value="" disabled>Select a range</option>
              <option>Under ₹5000</option>
              <option>₹5,000 – ₹10,000</option>
              <option>₹10,000 – ₹20,000</option>
              <option>₹20,000 – ₹50,000</option>
              <option>Let’s discuss</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-[10px] uppercase tracking-wider text-muted sm:col-span-2">
            Tell me about your project
            <textarea
              className={`${fieldClass} resize-y`}
              name="message"
              rows="4"
              placeholder="A few details about your idea..."
              required
            />
          </label>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-ink px-6 py-4 text-[11px] uppercase tracking-wider text-white transition-colors hover:bg-[#44443d] disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send enquiry"}
            </button>

            {status.text && (
              <p
                className={`mt-3 text-xs ${
                  status.type === "error" ? "text-red-600" : "text-muted"
                }`}
              >
                {status.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}