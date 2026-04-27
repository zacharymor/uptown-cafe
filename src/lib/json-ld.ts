import { absolutePublicUrl } from "@/lib/assets";
import { site } from "@/lib/site";

export function restaurantJsonLd() {
  const streetAddress = site.address.street;
  const addressLocality = site.address.city;
  const addressRegion = site.address.state;
  const postalCode = site.address.zip;
  const primaryImage = absolutePublicUrl(site.gallery[0]?.src ?? "");

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name,
    description: site.description,
    ...(primaryImage ? { image: primaryImage } : {}),
    telephone: site.phoneTel,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress,
      addressLocality,
      addressRegion,
      postalCode,
      addressCountry: "US",
    },
    servesCuisine: "American",
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "07:00",
        closes: "15:00",
      },
    ],
    sameAs: [site.social.facebook, site.social.instagram].filter(Boolean),
  };
}
