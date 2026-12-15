export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.dhanvexhealthcare.in";

export const SITE_INFO = {
  name: "Dhanvex Healthcare",
  shortName: "Dhanvex",
  tagline: "Your Trusted Partner in Pharmaceutical Healthcare",
  email: "dhanvexhealthcare@gmail.com",
  telephone: "+91-9818259467",
  locality: "Gurugram",
  region: "Haryana",
  country: "IN",
  segments: [
    "Critical Care",
    "Antibiotics",
    "General Medicine",
    "Gastro",
    "Injectables",
    "Nutraceuticals",
    "Gynecology",
    "Derma",
  ],
} as const;
