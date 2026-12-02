import type { CollectionEntry } from 'astro:content';

export const DEFAULT_CATEGORY = 'General';

// Short descriptions shown on the Learning page. Add a line here when you create a new category.
export const CATEGORY_INFO: Record<string, string> = {
	Health: 'Everyday wellbeing: sleep, nutrition, stress, hydration and prevention.',
	Medicine: 'Clear explanations of common conditions, tests, treatments and vaccines.',
	Fitness: 'Strength, cardio, mobility, nutrition and recovery, explained step by step.',
	AI: 'Artificial intelligence, machine learning and how to use them responsibly.',
	Technology: 'Emerging technology explained in plain language.',
};

export const categorySlug = (name: string) =>
	name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const getCategory = (post: CollectionEntry<'blog'>): string =>
	(post.data as { category?: string }).category || DEFAULT_CATEGORY;

export const sortPosts = (posts: CollectionEntry<'blog'>[]) =>
	[...posts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

export const readingTime = (body = '') =>
	Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));

export const formatDate = (d: Date) =>
	d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
