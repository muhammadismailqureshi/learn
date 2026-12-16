import { courses } from '../data/courses';

const lessonIds = new Set(
	courses.flatMap((course) =>
		course.chapters.map((chapter) => chapter.lesson)
	)
);

/** True for posts that are course lessons, not standalone articles. */
export const isLesson = (post: { id: string }) => lessonIds.has(post.id);