import { Portfolio } from "@/src/Portfolio";
import { PortfolioEntry } from "@/src/components/PortfolioEntry";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/src/config/site";

const personId = new URL("#sem-bunly", SITE_URL).href;
const websiteId = new URL("#website", SITE_URL).href;
const profilePageId = new URL("#profile", SITE_URL).href;

const personJsonLd = {
  "@type": "Person",
  "@id": personId,
  name: "Sem Bunly",
  alternateName: ["Sembunly", "sembunly", "Sembunly Developer"],
  url: SITE_URL,
  image: new URL("profile.jpg", SITE_URL).href,
  mainEntityOfPage: { "@id": profilePageId },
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

const portfolioJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    personJsonLd,
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: SITE_URL,
      name: "Sembunly",
      alternateName: ["Sem Bunly", "sembunly", "Sembunly Developer", "Sembunly Portfolio"],
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": profilePageId,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioJsonLd).replace(/</g, "\\u003c") }}
      />
      <PortfolioEntry>
        <Portfolio />
      </PortfolioEntry>
    </>
  );
}
