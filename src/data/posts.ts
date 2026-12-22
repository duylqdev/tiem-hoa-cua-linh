import { getCollection, type CollectionEntry } from 'astro:content';
import data from './categories.json';

export const categories = data.items;
export type Post = CollectionEntry<'posts'>;
export const getPosts = async () =>
  (await getCollection('posts')).sort((a, b) => +b.data.date - +a.data.date);
export const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name;
