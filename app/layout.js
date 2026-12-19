
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: {
    default: "Mithlesh AKD | Colorist & Album Designer",
    template: "%s | Mithlesh AKD",
  },
  description:
    "Explore Mithlesh AKD's creative photography, color grading, album artwork, and visual storytelling portfolio.",

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Mithlesh AKD",
    title: "Mithlesh AKD | Colorist & Album Designer",
    description:
      "Explore creative photography, color grading, album artwork, and visual storytelling by Mithlesh AKD.",
    url: "https://mithilesh.pages.dev/",
  },

  twitter: {
    card: "summary_large_image",
    title: "Mithlesh AKD | Colorist & Album Designer",
    description:
      "Explore creative photography, color grading, album artwork, and visual storytelling by Mithlesh AKD.",
  },
};

export default function RootLayout({ children }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mithlesh AKD",
    jobTitle: "Colorist & Album Designer",
    url: "https://mithilesh.pages.dev/",
    sameAs: [
      "https://www.instagram.com/YOUR_USERNAME/",
      "https://www.facebook.com/YOUR_USERNAME/",
    ],
  };

  return (
    <html lang="en">
      <body className="bg-[#EEE5DA] font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />

        <Header />
        <main className="min-h-[calc(100vh-190px)]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
