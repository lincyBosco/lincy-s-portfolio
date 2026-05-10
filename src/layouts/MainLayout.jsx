import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function MainLayout({ children }) {
  return (
    <div className="relative min-h-screen bg-void text-white">
      {/* Noise overlay for texture */}
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
