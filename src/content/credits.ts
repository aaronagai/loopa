import { blog } from "./blog";

export type ImageCredit = { subject: string; credit: string; href: string; changes?: string };

/**
 * Photos used on the site whose licence asks for a credit, gathered on
 * /credits so nothing sits on the images. Blog covers come from the posts.
 * Drop an entry when its photo is replaced.
 */
const sections: ImageCredit[] = [
  {
    subject: "Mount Santubong (home page)",
    credit: "Cerevisae, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Mount_Santubong_view_from_Loba_Kara_river_bridge.jpg",
    changes: "Cropped and colour graded",
  },
  {
    subject: "Oil palm estate (Industries)",
    credit: "T. R. Shankar Raman, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Oil_palm_and_rainforest_fragment_Borneo.JPG",
    changes: "Cropped, colour graded and annotated",
  },
  {
    subject: "Satellite view (Industries)",
    credit: "NASA/METI/AIST/Japan Space Systems, public domain",
    href: "https://commons.wikimedia.org/wiki/File:Brunei-Sarawak_Border_(ASTER).jpg",
    changes: "Cropped and colour graded",
  },
  {
    subject: "Batang Lupar (contact banner)",
    credit: "Scipio66africanus, CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Sunset_at_Batang_Lupar.jpg",
    changes: "Cropped, blurred and colour graded",
  },
];

export const imageCredits: ImageCredit[] = [
  ...sections,
  ...blog.posts.map((p) => ({ subject: p.cover.alt, credit: p.cover.credit, href: p.cover.creditHref })),
];
