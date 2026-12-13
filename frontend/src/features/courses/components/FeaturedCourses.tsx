import FeaturedCourseCards from '@/features/courses/components/FeaturedCourseCards'
import PublishedCoursesRetry from '@/features/courses/components/PublishedCoursesRetry'
import { getPublishedCourses } from '@/features/courses/queries/published-courses'

export default async function FeaturedCourses() {
	const courses = await getPublishedCourses()
	return courses ? <FeaturedCourseCards courses={courses} /> : <PublishedCoursesRetry variant="featured" />
}
