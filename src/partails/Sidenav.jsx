import { NavLink } from 'react-router-dom'

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-4 py-3 text-base duration-200 ${
    isActive
      ? 'bg-gradient-to-r from-[#6556CD] to-[#967DEB] text-white shadow-lg shadow-[#6556CD]/30'
      : 'text-zinc-200 hover:bg-white/10 hover:text-white'
  }`

const Sidenav = ({ onNavigate }) => {
  const handleClick = () => onNavigate?.()

  return (
    <div className="flex h-full flex-col bg-slate-950/60 backdrop-blur-xl border-r border-white/10 p-6 text-zinc-200">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6556CD] to-[#967DEB] text-2xl shadow-lg shadow-[#6556CD]/30">
          🎬
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-wide">MovieShow</h1>
          <p className="text-xs text-zinc-400">Movie Explorer</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Discover</h2>
        <NavLink to="/?category=trending" className={navLinkClass} onClick={handleClick}>
          <i className="ri-fire-fill" />
          Trending
        </NavLink>
        <NavLink to="/?category=popular" className={navLinkClass} onClick={handleClick}>
          <i className="ri-star-fill" />
          Popular
        </NavLink>
        <NavLink to="/?category=tv" className={navLinkClass} onClick={handleClick}>
          <i className="ri-tv-fill" />
          TV Shows
        </NavLink>
        <NavLink to="/?category=people" className={navLinkClass} onClick={handleClick}>
          <i className="ri-team-fill" />
          People
        </NavLink>

        <div className="mt-8 border-t border-white/10 pt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Info</h2>
          <NavLink to="/about" className={navLinkClass} onClick={handleClick}>
            <i className="ri-information-2-fill" />
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass} onClick={handleClick}>
            <i className="ri-phone-fill" />
            Contact
          </NavLink>
        </div>
      </nav>

      <div className="mt-6 text-xs text-zinc-500">
        <p>Tip: Use the search box to find any movie.</p>
      </div>
    </div>
  )
}

export default Sidenav
