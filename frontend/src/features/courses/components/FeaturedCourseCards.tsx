import CourseCard from '@/features/courses/components/CourseCard'
import type { CourseDto } from '@/types'

export default function FeaturedCourseCards({ courses }: { courses: CourseDto[] }) {
	const sorted = [...courses].sort(
		(a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
	).slice(0, 6)

	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16 w-full">
			{sorted.map((course) => (
				<CourseCard key={course.id} course={course} />
			))}
		</div>
	)
}
