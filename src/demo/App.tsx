import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AppShell } from '../shells'
import { DashboardHome, EmptyState, ErrorPage, MultiStepForm, Settings, SignIn, SignUp } from '../templates'
import { Gallery } from './Gallery'
import { Home } from './Home'
import { githubUrl, storybookUrl } from './links'
import { navItems, type PageId } from './pages'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { ThemeToggle } from './ThemeToggle'

export function App() {
  const [page, setPage] = useState<PageId>('home')
  const previousPage = useRef<PageId>(page)

  useEffect(() => {
    const label = navItems.find((item) => item.id === page)?.label ?? 'Overview'
    document.title = page === 'home' ? 'Shoji UI · Describe the form. Ship the page.' : `${label} · Shoji UI`
    if (previousPage.current === page) return
    previousPage.current = page
    document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true })
  }, [page])

  const go = (id: PageId) => {
    setPage(id)
    window.scrollTo({ top: 0 })
  }

  if (page === 'home') {
    return (
      <div className="shoji-site">
        <a className="shoji-shell__skip" href="#site-main">Skip to content</a>
        <SiteHeader />
        <main id="site-main" className="shoji-site__main" tabIndex={-1}>
          <Home onNavigate={go} />
        </main>
        <footer className="shoji-site__footer">
          <SiteFooter />
        </footer>
      </div>
    )
  }

  const pages: Record<Exclude<PageId, 'home'>, ReactNode> = {
    dashboard: <DashboardHome />,
    signin: <SignIn />,
    signup: <SignUp />,
    settings: <Settings />,
    onboarding: <MultiStepForm />,
    empty: <EmptyState onAction={() => go('onboarding')} />,
    error: <ErrorPage onHome={() => go('home')} onRetry={() => go('error')} />,
    components: <Gallery />,
  }

  return (
    <AppShell
      brand={
        <button type="button" className="shoji-brand-link" onClick={() => go('home')}>
          障子 Shoji
        </button>
      }
      navItems={navItems}
      activeId={page}
      onNavigate={(id) => go(id as PageId)}
      headerActions={
        <div className="shoji-header-actions">
          {storybookUrl && (
            <a className="shoji-header-link" href={storybookUrl} target="_blank" rel="noopener noreferrer">Storybook</a>
          )}
          {githubUrl && (
            <a className="shoji-header-link" href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
          )}
          <ThemeToggle />
        </div>
      }
      footer={<SiteFooter />}
    >
      {pages[page]}
    </AppShell>
  )
}
