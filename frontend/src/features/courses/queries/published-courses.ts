import { serverFetch } from '@/lib/server-api'
import type { CourseDto } from '@/types'

export async function getPublishedCourses(): Promise<CourseDto[] | null> {
	try {
		const response = await serverFetch('/api/courses', { signal: AbortSignal.timeout(4_000) }, { auth: false })
		if (!response.ok) throw new Error(`Course API returned HTTP ${response.status}`)
		const courses: unknown = await response.json()
		if (!Array.isArray(courses)) throw new Error('Course API returned an unexpected response')
		return courses
	} catch (error) {
		console.error('Error fetching published courses:', error)
		return null
	}
}
