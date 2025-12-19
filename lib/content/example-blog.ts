// Example content source for blogs / news / updates.
// In production this would come from a headless CMS or database.

export interface BlogPost {
  slug: string;
  title: string;
  body: string;
  createdAt: string;
}

export const examplePosts: BlogPost[] = [
  {
    slug: "reduce-delivery-commissions",
    title: "How restaurants reduce delivery commissions with their own ordering system",
    body:
      "Third‑party marketplaces are helpful for discovery, but long‑term profit comes from repeat guests ordering directly from you. " +
      "In this guide, we explain how FoodChow restaurants shift frequent customers to branded apps using loyalty offers, better menu photos, and a smoother checkout experience.",
    createdAt: "2024-09-01"
  }
];

export function getPostBySlug(slug: string): BlogPost | null {
  return examplePosts.find((post) => post.slug === slug) ?? null;
}


