const url = process.env.NEXT_PUBLIC_SITE_URL ?? "https://template.vercel.app";
export const siteConfig = {
  alternateName: "Template - Admin",
  description: "Convex and nextjs template",
  keywords: ["Template"],
  links: {
    email: "leconstantin@proton.me",
    github: "https://github.com/leconstantin",
    instagram: "https://www.instagram.com/rathon.fast/",
    linkedin: "https://www.linkedin.com/in/leoconstantin/",
    whatsapp: "https://wa.me/250792636403",
    x: "https://x.com/le_con82546",
    youtube: "https://www.youtube.com/@RathonRw",
  },
  name: "Template",
  ogImage: `${url}/opengraph-image.png`,
  url,
};

export const META_THEME_COLORS = {
  dark: "#000000",
  light: "#ffffff",
};

export const POSTS_PER_PAGE = 2;
export const INBOX_PAGE_SIZE = 15;
