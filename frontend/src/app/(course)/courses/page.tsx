import CoursesBrowser from "@/features/courses/components/CoursesBrowser"
import { getPublishedCourses } from '@/features/courses/queries/published-courses'

export const dynamic = 'force-dynamic'
export const maxDuration = 90

export default async function CourseCatalogPage() {
	const courses = await getPublishedCourses()
	return <CoursesBrowser courses={courses ?? []} />
}
