import { AdminSidebar } from '@/components/admin/sidebar'
import { AdminHeader } from '@/components/admin/header'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-luxury-dark">
      <AdminSidebar />
      <AdminHeader />
      <div className="lg:ml-64 pt-16">
        {children}
      </div>
    </div>
  )
}
