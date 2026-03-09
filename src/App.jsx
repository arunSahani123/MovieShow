import { useState } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import About from './components/About'
import Contact from './components/Contact'
import Home from './components/Home'
import MovieDetail from './components/MovieDetail'
import Sidenav from './partails/Sidenav'

const Layout = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-zinc-950 to-slate-900 text-white">
      <div className="flex min-h-screen">
        <div className="hidden md:flex md:fixed md:inset-y-0 md:left-0 md:w-72">
          <Sidenav />
        </div>

        <div className="flex flex-1 flex-col md:ml-72">
          <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-xl text-white transition hover:bg-white/10 md:hidden"
              aria-label="Open navigation"
            >
              <i className="ri-menu-line" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6556CD] to-[#967DEB] text-lg font-bold shadow-lg shadow-[#6556CD]/30">
                🎬
              </div>

              <div className="hidden md:block">
                <h1 className="text-lg font-bold">MovieShow</h1>
                <p className="text-xs text-zinc-400">Browse movies, shows & people</p>
              </div>
            </div>

            <div className="hidden md:block text-xs text-zinc-400">Search or pick a category to begin</div>
          </header>

          <main className="flex-1 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>

      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 md:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            className="absolute left-0 top-0 h-full w-72 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Sidenav onNavigate={() => setMobileNavOpen(false)} />
          </div>
        </div>
      )}
    </div>
  )
}

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="movie/:id" element={<MovieDetail />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}

export default App
