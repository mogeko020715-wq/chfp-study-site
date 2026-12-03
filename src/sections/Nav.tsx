import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ChevronDown, Menu, Moon, Sun, UserRound, X } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { useAccount } from '@/hooks/useAccount'
import AccountDialog from '@/components/AccountDialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

// 桌面导航：主入口 +「概念图鉴」分组下拉（卡片/实战）+「更多」下拉；移动端菜单仍是完整列表
const links = [
  { to: '/', label: '学习框架' },
  { to: '/tools', label: '工具箱' },
  { to: '/flashcards', label: '闪卡记忆' },
  { to: '/quiz', label: '自测刷题' },
]
const conceptLinks = [
  { to: '/concepts', label: '概念卡片' },
  { to: '/practice', label: '实战练习' },
]
const moreLinks = [
  { to: '/news', label: '行业资讯' },
  { to: '/exams', label: '真题试卷' },
  { to: '/analysis', label: '数据复盘' },
]
const allLinks = [
  links[0],
  { to: '/concepts', label: '概念图鉴' },
  conceptLinks[1],
  links[1],
  links[2],
  links[3],
  ...moreLinks,
]

export default function Nav({ masteredCount }: { masteredCount: number }) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 12)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const { user } = useAccount()
  const [dialog, setDialog] = useState<'login' | 'manage' | null>(null)
  const location = useLocation()
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  // Esc 关闭移动端菜单
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled ? 'border-neutral-200 bg-white/90 backdrop-blur' : 'border-transparent bg-white'
      }`}
    >
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="whitespace-nowrap text-sm font-semibold text-neutral-900">
          CHFP 学习站
        </Link>
        <nav className="hidden items-center gap-5 sm:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-sm transition-colors ${
                isActive ? 'font-medium text-neutral-900' : 'text-neutral-500 hover:text-neutral-900'
              }`
            }
          >
            学习框架
          </NavLink>
          <DropdownMenu>
            <DropdownMenuTrigger
              className={`flex items-center gap-0.5 text-sm transition-colors outline-none ${
                conceptLinks.some((l) => l.to === location.pathname)
                  ? 'font-medium text-neutral-900'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              概念图鉴
              <ChevronDown className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-32">
              {conceptLinks.map((l) => (
                <DropdownMenuItem key={l.to} asChild>
                  <Link to={l.to}>{l.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {links.slice(1).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive ? 'font-medium text-neutral-900' : 'text-neutral-500 hover:text-neutral-900'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger
              className={`flex items-center gap-0.5 text-sm transition-colors outline-none ${
                moreLinks.some((l) => l.to === location.pathname)
                  ? 'font-medium text-neutral-900'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              更多
              <ChevronDown className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-32">
              {moreLinks.map((l) => (
                <DropdownMenuItem key={l.to} asChild>
                  <Link to={l.to}>{l.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setDialog(user ? 'manage' : 'login')}
            aria-label={user ? `管理账户：${user}` : '登录'}
            className="flex items-center gap-1 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
          >
            <UserRound className="h-4 w-4" />
            <span className="hidden sm:inline">{user ?? '登录'}</span>
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? '切换到日间模式' : '切换到夜间模式'}
            className="flex h-7 w-7 items-center justify-center rounded-full text-neutral-500 transition-colors hover:text-neutral-900"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <span className="hidden text-sm text-neutral-500 sm:inline">
            已掌握 <span className="font-medium text-neutral-900">{masteredCount}</span>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={menuOpen}
            className="flex h-7 w-7 items-center justify-center rounded-full text-neutral-500 transition-colors hover:text-neutral-900 sm:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 top-12 z-40 bg-black/30 sm:hidden"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav className="relative z-50 max-h-[calc(100vh-3rem)] overflow-y-auto border-t border-neutral-200 bg-white px-4 py-2 sm:hidden">
          {allLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  isActive ? 'bg-neutral-100 font-medium text-neutral-900' : 'text-neutral-600'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="mt-2 border-t border-neutral-200 px-3 py-3 text-sm text-neutral-500">
            已掌握 <span className="font-medium text-neutral-900">{masteredCount}</span>
          </div>
        </nav>
        </>
      )}
      {dialog && <AccountDialog mode={dialog} onClose={() => setDialog(null)} />}
    </header>
  )
}
