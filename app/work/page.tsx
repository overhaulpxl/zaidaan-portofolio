import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WorkArchiveClient } from "@/components/projects/work-archive-client";
import { fetchProjects } from "@/lib/supabase/data";
import { ScrollLetters } from "@/components/motion/scroll-letters";
import { ScrollScenes } from "@/components/motion/scroll-scenes";
import { siteConfig } from "@/content/site";

const description = "Selected websites, Discord bots, and games by Zaidaan Zalfaa.";
const socialImageUrl = new URL("/images/og-work.jpg", siteConfig.url).toString();

export const metadata: Metadata = {
  title: { absolute: "Project Archive — Zaidaan Zalfaa" },
  description,
  alternates: { canonical: `${siteConfig.url}/work` },
  openGraph: {
    type: "website",
    title: "Project Archive — Zaidaan Zalfaa",
    description,
    url: `${siteConfig.url}/work`,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [{ url: socialImageUrl, width: 1200, height: 630, alt: "Project archive: screenshots of Aeralis, Blackroom Protocol and NOIRÉL" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Archive — Zaidaan Zalfaa",
    description,
    images: [{ url: socialImageUrl, width: 1200, height: 630, alt: "Project archive: screenshots of Aeralis, Blackroom Protocol and NOIRÉL" }],
  },
};

export default async function WorkPage() {
  const publishedProjects = (await fetchProjects()).filter((project) => project.published);

  const workStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteConfig.url}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Project Archive",
            item: `${siteConfig.url}/work`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${siteConfig.url}/work#collection`,
        url: `${siteConfig.url}/work`,
        name: "Project Archive — Zaidaan Zalfaa",
        description,
        isPartOf: {
          "@type": "WebSite",
          url: `${siteConfig.url}/`,
          name: siteConfig.seo.title,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(workStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div id="top" className="flex min-h-screen flex-col overflow-x-clip bg-[#f8f9fa] text-[#000000]">
        <ScrollScenes />
        <Header />
        <main data-route-page="work" tabIndex={-1} className="flex-grow pt-[140px] pb-24 px-[5vw]">
          {/* Chapter Header */}
          <div data-archive-heading data-weight-scene className="mb-16 lg:mb-24">
            <h1 className="font-['Montserrat'] text-[clamp(52px,11vw,176px)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
              <span data-hero-shift><ScrollLetters text="PROJECT" /></span>{" "}
              <span data-hero-shift><ScrollLetters text="ARCHIVE" /></span>
            </h1>
          </div>

          <div data-archive-content><WorkArchiveClient initialProjects={publishedProjects} /></div>
        </main>
        
        <Footer />
      </div>
    </>
  );
}