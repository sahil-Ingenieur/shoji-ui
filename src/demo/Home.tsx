import { useState } from 'react'
import { Button, Modal, Tag } from '../components'
import { AccentPicker } from './AccentPicker'
import { CodeBlock } from './CodeBlock'
import { Playground } from './Playground'
import { waitlistPreset } from './presets'
import { installCommand, lineCount, themeSnippet, usageSnippet, withoutShojiCode } from './snippets'
import type { PageId } from './pages'

interface TemplateCard {
  id: PageId
  title: string
  description: string
  formDriven: boolean
}

const templates: TemplateCard[] = [
  { id: 'signin', title: 'Sign in', description: 'Email and password, validated.', formDriven: true },
  { id: 'signup', title: 'Sign up', description: 'Passwords that must match.', formDriven: true },
  { id: 'settings', title: 'Settings', description: 'Tabs, switches and a confirm dialog.', formDriven: true },
  { id: 'onboarding', title: 'Multi-step form', description: 'Three steps with a review.', formDriven: true },
  { id: 'dashboard', title: 'Dashboard', description: 'Stats and activity in the shell.', formDriven: false },
  { id: 'empty', title: 'Empty state', description: 'A calm first-run screen.', formDriven: false },
  { id: 'error', title: 'Error page', description: 'Not-found and server errors.', formDriven: false },
]

const heroLines = lineCount(waitlistPreset.code)
const handWiredLines = lineCount(withoutShojiCode)

function scrollToId(id: string) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

export interface HomeProps {
  onNavigate: (id: PageId) => void
}

export function Home({ onNavigate }: HomeProps) {
  const [showHandWired, setShowHandWired] = useState(false)

  return (
    <div className="shoji-home">
      <section className="shoji-hero" aria-labelledby="home-title">
        <div className="shoji-hero__copy">
          <p className="shoji-kicker">障子 · Shoji UI</p>
          <h1 id="home-title">Describe the form. Ship the page.</h1>
                    <p className="shoji-hero__lede">A design system that turns a schema into a validated form, and a form into a themed page.</p>
          <div className="shoji-actions">
            <Button onClick={() => scrollToId('write-less')}>Try the form</Button>
            <Button variant="ghost" onClick={() => scrollToId('templates')}>Browse templates</Button>
          </div>
        </div>
        <div className="shoji-hero__proof">
          <CodeBlock label={`SchemaForm · ${heroLines} lines`} code={waitlistPreset.code} />
          <p className="shoji-hero__compare">
            <strong>{heroLines} lines.</strong> The hand-wired version is {handWiredLines}.{' '}
            <button type="button" className="shoji-linkbutton" onClick={() => setShowHandWired(true)}>
              See the {handWiredLines} lines
            </button>
          </p>
        </div>
      </section>
            <section className="shoji-section shoji-why" aria-labelledby="why-title">
        <h2 id="why-title">Why we built it</h2>
        <p className="shoji-why__lead">
          Most design systems hand you buttons and inputs, then leave the hard part to you: the form, the validation, the page around it. Every team rebuilds that part a little differently, and the differences are where bugs and accessibility gaps creep in.
        </p>
        <div className="shoji-why__points">
          <div>
            <h3>Parts are not the product</h3>
            <p>The repeated work is forms, shells and pages, so that is what Shoji ships finished.</p>
          </div>
          <div>
            <h3>Consistency should not take discipline</h3>
            <p>One schema engine means every form validates, reports errors and handles submit the same way.</p>
          </div>
          <div>
            <h3>A system should bend</h3>
            <p>Every component takes className, style, a ref and tokens, so you rarely need to fork it.</p>
          </div>
        </div>
      </section>

      <Playground />

      <section id="templates" className="shoji-section" aria-labelledby="templates-title">
        <h2 id="templates-title">Whole pages, not parts</h2>
        <p className="shoji-section__lede">Seven pages built from the same parts, each running inside the AppShell you are looking at right now.</p>
        <ul className="shoji-templates">
          {templates.map((template) => (
            <li key={template.id} className="shoji-card shoji-template-card">
              <div>
                <Tag tone={template.formDriven ? 'accent' : 'neutral'}>{template.formDriven ? 'Schema form' : 'Layout'}</Tag>
                <h3>{template.title}</h3>
                <p>{template.description}</p>
              </div>
              <Button variant="tertiary" size="sm" aria-label={`Open ${template.title} template`} onClick={() => onNavigate(template.id)}>
                Open
              </Button>
            </li>
          ))}
        </ul>
      </section>

      <section id="theming" className="shoji-section" aria-labelledby="theme-title">
        <h2 id="theme-title">Make it yours</h2>
        <p className="shoji-section__lede">Pick an accent and the whole demo follows. Every component also takes className, style and a ref.</p>
        <div className="shoji-split">
          <AccentPicker />
          <CodeBlock label="Tokens and escape hatches" code={themeSnippet} />
        </div>
      </section>

      <section className="shoji-section" aria-labelledby="start-title">
        <h2 id="start-title">Get started</h2>
        <div className="shoji-split">
          <CodeBlock label="Install" code={installCommand} />
          <CodeBlock label="Use it" code={usageSnippet} />
        </div>
        <p className="shoji-fine">Next up: a visual builder and CLI that generate shells and templates from the schemas you already write.</p>
      </section>

      <Modal open={showHandWired} title={`The same form, hand-wired (${handWiredLines} lines)`} size="lg" onClose={() => setShowHandWired(false)}>
        <CodeBlock label="React Hook Form + Zod + Carbon" code={withoutShojiCode} />
      </Modal>
    </div>
  )
}