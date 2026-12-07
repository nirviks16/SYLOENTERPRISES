/**
 * SYLO ENTERPRISE content. Product and client copy is taken from each live
 * site (or the owner's repo descriptions); don't invent claims here.
 */

export const CONTACT = {
  email: "nirviks16@gmail.com",
  github: "https://github.com/nirviks16",
  linkedin: "https://www.linkedin.com/in/nirvik-sharma/",
};

export const PRODUCTS = [
  {
    name: "StudioSync",
    kind: "Booking platform",
    tagline: "Your brand. Your business. One platform.",
    body: "Custom websites with scheduling, payments, and Instagram for independent beauty professionals.",
    url: "https://www.studiosync.site",
    domain: "studiosync.site",
    image: "/work/studiosync.jpg",
  },
  {
    name: "SYLO AI",
    kind: "AI agency",
    tagline: "Never lose a job to voicemail.",
    body: "An AI agency for Utah home-service businesses. AI receptionists that answer missed calls 24/7 and book the job, plus websites and SEO.",
    url: "https://syloai.site",
    domain: "syloai.site",
    image: "/work/syloai.jpg",
  },
] as const;

export const WORK = [
  {
    name: "Utah Auto Upholstery",
    by: "SYLO AI",
    place: "Sandy, Utah",
    body: "40+ years, cars / furniture / boats.",
    url: "https://utahautoupholstery.com",
    domain: "utahautoupholstery.com",
    image: "/work/utah-auto-upholstery.jpg",
  },
  {
    name: "CazaresNails",
    by: "StudioSync",
    place: "Salt Lake City, Utah",
    body: "Luxury nail tech in Salt Lake City, with online booking built in.",
    url: "https://cazaresnails.studiosync.site",
    domain: "cazaresnails.studiosync.site",
    image: "/work/cazaresnails.jpg",
  },
  {
    name: "Alpenglow Heating & Air",
    by: "SYLO AI",
    place: "Example site",
    body: "An example website for a fictional HVAC company.",
    url: "https://alpenglow-heating-demo.vercel.app",
    domain: "alpenglow-heating-demo.vercel.app",
    image: "/work/alpenglow.jpg",
  },
] as const;

export const MARQUEE = [
  "StudioSync",
  "SYLO AI",
  "AI receptionists",
  "Custom websites",
  "Online booking",
  "Payments",
  "SEO",
];
