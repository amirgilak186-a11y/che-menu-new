
import { useState } from 'react'
import { Routes, Route, useLocation, useParams } from 'react-router-dom'

import Header from './components/Header'
import Hero from './components/Hero'
import Cafes from './components/Cafes'
import Menu from './pages/Menu'

function HomePage() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <main className="min-h-screen bg-black">
      <div className="dark-pattern mx-auto min-h-screen w-full max-w-[600px]">
        <Header />

        <Hero
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
        />

        <Cafes searchTerm={searchTerm} />

        <footer
          id="about"
          className="border-t border-white/10 px-5 py-10 text-center text-sm text-white/40"
        >
          © ۲۰۲۶ چه‌منویی | دنیای کافه‌ها
        </footer>
      </div>
    </main>
  )
}

function CafeMenuPage() {
  const { cafeId } = useParams()
  const location = useLocation()

  const cafeName = location.state?.cafeName || 'منوی کافه'

  return (
    <div className="min-h-screen bg-[#090909]">
      <Menu
        cafeId={cafeId}
        cafeName={cafeName}
      />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/cafe/:cafeId/menu" element={<CafeMenuPage />} />
    </Routes>
  )
}
