import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { isLesson } from '../lib/lessons';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const posts = (await getCollection('blog')).filter((post)=>!isLesson(post));
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			...post.data,
			link: `/learning/${post.id}/`,
		})),
	});
}
