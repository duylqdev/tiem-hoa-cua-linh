import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/posts' }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        date: z.coerce.date(),
        category: z.string(), // a slug from data/categories.json; an unknown one only shows under "Tất cả",
        cover: image(),
        focus: z.string().default("50% 50%"), // the part of the cover to keep in view when it is cropped: across, down
        photos: z.array(image()).default([]),
        video: z.string().optional(), // a file in public/videos, e.g. /videos/rose.mp4
        featured: z.boolean().default(false), // the newest 7 featured posts fill the honeycomb
        summary: z.string(),
      }),
  }),
};
