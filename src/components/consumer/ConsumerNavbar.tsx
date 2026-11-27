import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher'
import Avatar from '@/components/ui/Avatar'

/**
 * OTT-style top navigation: transparent while at the top of a page that has a
 * hero, turning into a solid surface once the user scrolls.
 */
export default function ConsumerNavbar() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)

  const darkMode = useUiStore((s) => s.darkMode)
  const toggleDark = useUiStore((s) => s.toggleDarkMode)
  const isAuth = useAuthStore((s) => s.isAuthenticated())
  const user = useAuthStore((s) => s.user)

  // Pages that render a full-bleed hero behind the navbar.
  const overHero = location.pathname === '/' || location.pathname.startsWith('/titulo/')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  function submitSearch(e: FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (q) navigate(`/browse?q=${encodeURIComponent(q)}`)
    setSearchOpen(false)
  }

  const solid = scrolled || !overHero
  const linkBase = 'rounded-lg px-3 py-2 text-sm font-medium transition'

  return (
    <header
      className={`fixed top-0 z-40 w-full transition-colors duration-300 ${
        solid ? 'border-b border-white/10 bg-gray-950/85 backdrop-blur-md' : 'bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 text-white sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white shadow-theme-md">
            <IconBase name="play" size={18} />
          </span>
          <span className="text-lg font-bold tracking-tight">{t('brand')}</span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={({ isActive }) => `${linkBase} ${isActive ? 'text-white' : 'text-white/70 hover:text-white'}`}>
            {t('nav.home')}
          </NavLink>
          <NavLink to="/browse" className={({ isActive }) => `${linkBase} ${isActive ? 'text-white' : 'text-white/70 hover:text-white'}`}>
            {t('nav.browse')}
          </NavLink>
          <NavLink to="/minha-lista" className={({ isActive }) => `${linkBase} ${isActive ? 'text-white' : 'text-white/70 hover:text-white'}`}>
            {t('nav.myList')}
          </NavLink>
          <NavLink to="/planos" className={({ isActive }) => `${linkBase} ${isActive ? 'text-white' : 'text-white/70 hover:text-white'}`}>
            {t('nav.plans')}
          </NavLink>
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <form onSubmit={submitSearch} className="hidden items-center sm:flex">
            <div className={`flex items-center overflow-hidden rounded-full transition-all ${searchOpen ? 'w-56 border border-white/30 bg-black/40 px-3' : 'w-10'}`}>
              <button type="button" onClick={() => setSearchOpen((s) => !s)} className="flex h-10 w-10 shrink-0 items-center justify-center text-white/80 hover:text-white" aria-label={t('common.search')}>
                <IconBase name="search" size={18} />
              </button>
              {searchOpen && (
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('common.searchPlaceholder')}
                  className="h-10 w-full bg-transparent text-sm text-white placeholder:text-white/50 outline-none"
                />
              )}
            </div>
          </form>

          <button
            type="button"
            onClick={toggleDark}
            aria-label={t('common.theme')}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            <IconBase name={darkMode ? 'sun' : 'moon'} size={18} />
          </button>
          <LanguageSwitcher />

          {isAuth ? (
            <div className="relative" ref={menuRef}>
              <button type="button" onClick={() => setMenuOpen((s) => !s)} className="ml-1 flex items-center gap-2">
                <Avatar src={user?.avatar} name={user?.name} size="sm" />
                <IconBase name="chevron-down" size={16} className="hidden text-white/70 sm:block" />
              </button>
              {menuOpen && (
                <div className="surface-card absolute right-0 mt-3 w-52 rounded-xl border py-1 shadow-theme-lg">
                  <div className="border-b border-themed px-4 py-3">
                    <p className="text-sm font-medium text-heading">{user?.name}</p>
                    <p className="truncate text-xs text-muted">{user?.email}</p>
                  </div>
                  <Link to="/app" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-body hover:bg-gray-50 dark:hover:bg-gray-800">
                    <IconBase name="dashboard" size={16} /> {t('nav.manage')}
                  </Link>
                  <Link to="/minha-lista" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-body hover:bg-gray-50 dark:hover:bg-gray-800">
                    <IconBase name="plus" size={16} /> {t('nav.myList')}
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="hidden h-10 items-center rounded-lg px-3 text-sm font-medium text-white/80 transition hover:text-white sm:flex">
                {t('nav.login')}
              </Link>
              <Link to="/registro" className="flex h-10 items-center rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600">
                {t('nav.register')}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
