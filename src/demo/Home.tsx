import { useState } from 'react'
import { Button, Modal, Tag } from '../components'
import { AccentPicker } from './AccentPicker'
import { CodeBlock } from './CodeBlock'
import { githubUrl, storybookUrl } from './links'
import type { PageId } from './pages'
import { Playground } from './Playground'
import { waitlistPreset } from './presets'
import { scrollToId } from './scroll'
import { lineCount, themeSnippet, usageSnippet, withoutShojiCode } from './snippets'
import { TemplateThumb } from './TemplateThumb'
import { ThemeChoice } from './ThemeChoice'
import { TwoWays } from './TwoWays'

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

const componentNames = ['Button', 'Input', 'Textarea', 'Select', 'Dropdown', 'Checkbox', 'Radio', 'Switch', 'Tag', 'Tooltip', 'Modal', 'Tabs', 'Breadcrumb', 'Toast', 'Avatar']

const heroLines = lineCount(waitlistPreset.code)
const handWiredLines = lineCount(withoutShojiCode)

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

      <Playground />

      <TwoWays />

      <section id="templates" className="shoji-section" aria-labelledby="templates-title">
        <h2 id="templates-title">Whole pages, not parts</h2>
        <p className="shoji-section__lede">Seven pages built from the same parts. Each one opens inside the AppShell, with its navigation, header and footer in place.</p>
        <ul className="shoji-templates">
          {templates.map((template) => (
            <li key={template.id} className="shoji-card shoji-template-card">
              <TemplateThumb id={template.id} />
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

      <section id="component-list" className="shoji-section" aria-labelledby="components-title">
        <h2 id="components-title">Fifteen Carbon components, re-tokened</h2>
        <p className="shoji-section__lede">Carbon underneath for accessibility and behaviour, Shoji tokens on top for the calm.</p>
        <ul className="shoji-chips" aria-label="Components">
          {componentNames.map((name) => (
            <li key={name} className="shoji-chip">{name}</li>
          ))}
        </ul>
        <div className="shoji-actions">
          <Button variant="tertiary" size="sm" onClick={() => onNavigate('components')}>Open the component gallery</Button>
          {storybookUrl && (
            <a className="shoji-linkbutton" href={storybookUrl} target="_blank" rel="noopener noreferrer">
              Browse Storybook<span className="shoji-sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </section>

      <section id="theming" className="shoji-section" aria-labelledby="theme-title">
        <h2 id="theme-title">Make it yours</h2>
        <p className="shoji-section__lede">Washi is the light theme and Sumi the dark one. Switch theme, pick an accent, and every component follows. Each one also takes className, style and a ref.</p>
        <div className="shoji-split">
          <div className="shoji-stack">
            <ThemeChoice />
            <AccentPicker />
          </div>
          <CodeBlock label="Tokens and escape hatches" code={themeSnippet} />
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

      <section className="shoji-section" aria-labelledby="start-title">
        <h2 id="start-title">Get started</h2>
        <div className="shoji-split">
          <div className="shoji-card shoji-notice">
            <span className="shoji-badge">Coming soon to npm</span>
            <h3>The first release is on its way</h3>
            <p>
              @ingenieur/shoji-ui is not published yet. Until it is, you can read the source, run the Storybook and try every template on this page.
            </p>
            {githubUrl && (
              <a className="shoji-linkbutton" href={githubUrl} target="_blank" rel="noopener noreferrer">
                Follow the repository on GitHub<span className="shoji-sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
          <CodeBlock label="Usage · preview of the API" code={usageSnippet} />
        </div>
        <p className="shoji-fine">Next up: a visual builder and CLI that generate shells and templates from the schemas you already write.</p>
      </section>

      <Modal open={showHandWired} title={`The same form, hand-wired (${handWiredLines} lines)`} size="lg" onClose={() => setShowHandWired(false)}>
        <CodeBlock label="React Hook Form + Zod + Carbon" code={withoutShojiCode} />
      </Modal>
    </div>
  )
}
