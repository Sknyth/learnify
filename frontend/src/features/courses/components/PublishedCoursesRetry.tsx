'use client'

import { useEffect, useState } from 'react'
import CoursesBrowser from '@/features/courses/components/CoursesBrowser'
import FeaturedCourseCards from '@/features/courses/components/FeaturedCourseCards'
import type { CourseDto } from '@/types'

const RETRY_DELAYS = [0, 3_000, 7_000, 12_000]

export default function PublishedCoursesRetry({ variant }: { variant: 'featured' | 'catalog' }) {
	const [courses, setCourses] = useState<CourseDto[] | null>(null)
	const [failed, setFailed] = useState(false)
	const [retry, setRetry] = useState(0)

	useEffect(() => {
		const controller = new AbortController()
		let timer: ReturnType<typeof setTimeout>

		function scheduleAttempt(index: number) {
			timer = setTimeout(async () => {
				try {
					const response = await fetch('/api/courses', {
						cache: 'no-store',
						credentials: 'omit',
						signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12_000)]),
					})
					if (!response.ok) throw new Error(`Course API returned HTTP ${response.status}`)
					const result: unknown = await response.json()
					if (!Array.isArray(result)) throw new Error('Course API returned an unexpected response')
					if (!controller.signal.aborted) setCourses(result)
				} catch {
					if (controller.signal.aborted) return
					if (index + 1 < RETRY_DELAYS.length) scheduleAttempt(index + 1)
					else setFailed(true)
				}
			}, RETRY_DELAYS[index])
		}

		scheduleAttempt(0)
		return () => {
			clearTimeout(timer)
			controller.abort()
		}
	}, [retry])

	if (courses) {
		return variant === 'catalog' ? <CoursesBrowser courses={courses} /> : <FeaturedCourseCards courses={courses} />
	}

	return (
		<section className={variant === 'catalog' ? 'flex flex-col gap-2 px-8 py-12 sm:px-12 lg:px-24' : 'flex flex-col gap-2'}>
			{variant === 'catalog' && <h1 className="text-4xl font-bold">Explore Courses</h1>}
			<p role="status" className="text-sm text-gray-600">
				{failed ? 'Courses are temporarily unavailable.' : 'The course server is taking longer than usual. Retrying…'}
			</p>
			{failed && (
				<button
					type="button"
					className="w-fit rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
					onClick={() => {
						setFailed(false)
						setRetry((attempt) => attempt + 1)
					}}
				>
					Try again
				</button>
			)}
		</section>
	)
}
