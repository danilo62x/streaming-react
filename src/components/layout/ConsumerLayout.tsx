import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import ConsumerNavbar from '@/components/consumer/ConsumerNavbar'
import ConsumerFooter from '@/components/consumer/ConsumerFooter'
import ToastStack from '@/components/ui/ToastStack'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export default function ConsumerLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-950">
      <ScrollToTop />
      <ConsumerNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <ConsumerFooter />
      <ToastStack />
    </div>
  )
}
