// The wide picture shown when a flower's link is shared: the whole photo on a soft blur of itself.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import type { APIRoute } from 'astro';
import { getPosts, type Post } from '../../data/posts';

export const getStaticPaths = async () => (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));

export const GET: APIRoute<{ post: Post }> = async ({ props: { post } }) => {
  const file = post.filePath!;
  const cover = fs.readFileSync(file, 'utf8').match(/^cover:\s*['"]?(.+?)['"]?\s*$/m)![1];
  const photo = await sharp(path.join(path.dirname(file), cover)).rotate().toBuffer();
  const back = await sharp(photo).resize(1200, 630, { fit: 'cover' }).blur(28).modulate({ brightness: 1.12 }).toBuffer();
  const front = await sharp(photo).resize(1200, 630, { fit: 'inside' }).toBuffer();
  const card = await sharp(back).composite([{ input: front }]).jpeg({ quality: 82 }).toBuffer();
  return new Response(new Uint8Array(card), { headers: { 'content-type': 'image/jpeg' } });
};
