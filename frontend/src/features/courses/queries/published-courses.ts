import { setTimeout } from 'node:timers/promises'
import { serverFetch } from '@/lib/server-api'
import type { CourseDto } from '@/types'

export async function getPublishedCourses(): Promise<CourseDto[] | null> {
	const signal = AbortSignal.timeout(85_000)
	const fetchCourses = () => serverFetch('/api/courses', { signal }, { auth: false })

	try {
		let response = await fetchCourses()
		if ([502, 503, 504].includes(response.status)) {
			await response.body?.cancel()
			await setTimeout(1_000, undefined, { signal })
			response = await fetchCourses()
		}

		if (!response.ok) throw new Error(`Course API returned HTTP ${response.status}`)
		return await response.json()
	} catch (error) {
		console.error('Error fetching published courses:', error)
		return null
	}
}
