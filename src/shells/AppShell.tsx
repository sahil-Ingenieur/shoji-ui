import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import classnames from 'classnames'

export interface NavItem {
  id: string
  label: string
  href?: string
}

export interface AppShellProps {
  brand: ReactNode
  navItems?: NavItem[]
  activeId?: string
  onNavigate?: (id: string) => void
  headerActions?: ReactNode
  footer?: ReactNode
  children: ReactNode
  className?: string
}

export function AppShell({ brand, navItems = [], activeId, onNavigate, headerActions, footer, children, className }: AppShellProps) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLButtonElement>(null)
  const navId = useId()
  const mainId = useId()
  const hasNav = navItems.length > 0

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className={classnames('shoji-shell', className)}>
      <a className="shoji-shell__skip" href={`#${mainId}`}>Skip to content</a>
      <header className="shoji-shell__header">
        {hasNav && (
          <button ref={menuRef} type="button" className="shoji-shell__menu" aria-expanded={open} aria-controls={navId} onClick={() => setOpen((v) => !v)}>
            Menu
          </button>
        )}
        <div className="shoji-shell__brand">{brand}</div>
        {headerActions}
      </header>
      <div className="shoji-shell__body">
        {hasNav && (
          <nav id={navId} className="shoji-shell__nav" aria-label="Primary" data-open={open}>
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href ?? `#${item.id}`}
                    aria-current={item.id === activeId ? 'page' : undefined}
                    onClick={(event) => {
                      setOpen(false)
                      if (onNavigate) {
                        event.preventDefault()
                        onNavigate(item.id)
                      }
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <main id={mainId} className="shoji-shell__main" tabIndex={-1}>{children}</main>
      </div>
      {footer && <footer className="shoji-shell__footer">{footer}</footer>}
    </div>
  )
}