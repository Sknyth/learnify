import Header from "@/components/layout/Header"
import { getCurrentUser } from "@/lib/get-current-user"
import { Suspense } from "react"

async function CoursesHeader() {
  const user = await getCurrentUser()
  return <Header user={user} />
}

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense>
        <CoursesHeader />
      </Suspense>
      <main className="flex-1 pt-16">
        {children}
      </main>
    </>
  )
}
