import CoursesBrowser from "@/features/courses/components/CoursesBrowser"
import PublishedCoursesRetry from '@/features/courses/components/PublishedCoursesRetry'
import { getPublishedCourses } from '@/features/courses/queries/published-courses'

export const dynamic = 'force-dynamic'

export default async function CourseCatalogPage() {
	const courses = await getPublishedCourses()
	return courses ? <CoursesBrowser courses={courses} /> : <PublishedCoursesRetry variant="catalog" />
}
