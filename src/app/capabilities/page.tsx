import type { Metadata } from "next";
import { home, site } from "@/content";
import { Container } from "@/components/ui";
import { CapabilityList, CapabilityStack, Contact } from "@/components/sections";

const { capabilitiesIntro: intro } = home;
const title = "Capabilities: Software, data, AI and geospatial systems";
const description =
  "What LOOPA builds: custom software, data platforms, AI workflows, operational dashboards and geospatial systems, designed to work as one stack.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${site.url}/capabilities/` },
  openGraph: {
    url: `${site.url}/capabilities/`,
    title: `Capabilities | ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.jpg`, width: 1200, height: 630, alt: site.seoTitle }],
  },
  twitter: { card: "summary_large_image", title: `Capabilities | ${site.name}`, description, images: [`${site.url}/og.jpg`] },
};

/** Capabilities: the stack as one drawing, then each capability in a row. */
export default function CapabilitiesPage() {
  return (
    <>
      <Container className="pt-16 pb-24 md:pt-24 md:pb-32">
        <p className="type-label text-muted">Capabilities</p>
        <div className="mt-5 grid gap-6 md:grid-cols-12 md:items-end">
          <h1 className="type-h2 text-balance md:col-span-8">
            {intro.heading}
            <span className="block text-muted">{intro.subheading}</span>
          </h1>
          <p className="type-body max-w-md text-pretty text-body md:col-span-4 md:justify-self-end">{intro.body[0]}</p>
        </div>
        <div className="mt-12 md:mt-16">
          <CapabilityStack />
        </div>
        <div className="mt-20 border-b border-line md:mt-28">
          <CapabilityList />
        </div>
      </Container>
      <Contact />
    </>
  );
}
