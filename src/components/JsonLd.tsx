import { person, siteUrl } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: person.name,
      url: person.url,
      email: person.email,
      telephone: person.telephone,
      jobTitle: person.jobTitle,
      description:
        "IT undergraduate at SLIIT and Web Developer at E Media Solution, focused on React, Laravel, full stack development, cloud, and machine learning.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Maho",
        addressCountry: "LK",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Sri Lanka Institute of Information Technology",
      },
      worksFor: {
        "@type": "Organization",
        name: "E Media Solution (Pvt) Ltd",
      },
      sameAs: person.sameAs,
      image: `${siteUrl}/main.jpeg`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Amesha Rajapaksha Portfolio",
      description:
        "Portfolio of Amesha Rajapaksha, an IT undergraduate and Web Developer.",
      inLanguage: "en-LK",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
