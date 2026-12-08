import { Portfolio } from "@/src/Portfolio";
import { PortfolioEntry } from "@/src/components/PortfolioEntry";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://bunli-it.site/#sem-bunly",
  name: "Sem Bunly",
  alternateName: ["Sembunly", "Sembunly Developer"],
  url: "https://bunli-it.site/",
  image: "https://bunli-it.site/man1.png",
  jobTitle: "Backend Developer",
  description: "Backend Developer and Software Engineering student based in Phnom Penh, Cambodia.",
  email: "mailto:sembunly2005@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Phnom Penh",
    addressCountry: "KH",
  },
  worksFor: { "@type": "Organization", name: "UDAYA Technology Co., Ltd.", url: "https://www.udaya-tech.com/" },
  memberOf: { "@type": "CollegeOrUniversity", name: "BELTEI International University" },
  alumniOf: { "@type": "HighSchool", name: "Hun Sen Saang High School" },
  knowsAbout: [
    "Backend development",
    "Laravel",
    "PHP",
    "Java",
    "Spring Boot",
    "React",
    "Flutter",
    "Databases",
    "Electronic Medical Record systems",
    "MySQL",
    "API development",
  ],
  sameAs: [
    "https://github.com/sembunly",
    "https://www.linkedin.com/in/sembunly/",
    "https://www.instagram.com/sem.bunli",
    "https://www.facebook.com/sem.bunlisem.14jan",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <PortfolioEntry>
        <Portfolio />
      </PortfolioEntry>
    </>
  );
}
