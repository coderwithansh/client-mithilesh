import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "AKD — Art Keyframe Design",
  description: "Creative Photography — Colorist and Album Designer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#EEE5DA] font-sans text-ink antialiased">
        <Header />
        <main className="min-h-[calc(100vh-190px)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}