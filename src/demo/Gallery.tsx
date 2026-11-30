import { useState } from 'react'
import { Avatar, Breadcrumb, Button, Checkbox, Dropdown, Input, Modal, Radio, Select, Switch, Tabs, Tag, Textarea, Toast, Tooltip } from '../components'

const options = [
  { label: 'Studio', value: 'studio' },
  { label: 'Team', value: 'team' },
]

export function Gallery() {
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(false)

  return (
    <div className="shoji-page">
      <div>
        <h1 className="shoji-page__title">Components</h1>
        <p className="shoji-page__lede">Fifteen primitives, all accepting className, style and refs where the element allows.</p>
      </div>
      <section className="shoji-card" aria-label="Actions" style={{ display: 'grid', gap: '1rem' }}>
        <div className="shoji-actions">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="tertiary">Tertiary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
        <div className="shoji-actions">
          <Tooltip label="Opens a dialog"><Button variant="tertiary" onClick={() => setOpen(true)}>Open modal</Button></Tooltip>
          <Button variant="tertiary" onClick={() => setToast(true)}>Show toast</Button>
        </div>
        {toast && <Toast kind="success" title="Saved" description="Your changes are live." onClose={() => setToast(false)} />}
        <div className="shoji-actions">
          <Tag>Neutral</Tag><Tag tone="accent">Accent</Tag><Tag tone="success">Success</Tag><Tag tone="danger">Danger</Tag><Tag tone="outline">Outline</Tag>
          <Avatar name="Aiko Tanaka" /><Avatar name="Ken Mori" size={40} />
        </div>
      </section>
      <section className="shoji-card" aria-label="Fields" style={{ display: 'grid', gap: '1.5rem' }}>
        <Input label="Input" placeholder="Type here" helperText="Helper text" />
        <Input label="Input with error" defaultValue="oops" error="Something is off" />
        <Textarea label="Textarea" />
        <Select label="Select" options={options} placeholder="Choose…" />
        <Dropdown label="Dropdown" items={options} />
        <Checkbox label="Checkbox" />
        <Switch label="Switch" />
        <Radio legend="Radio" name="gallery-radio" options={options} defaultValue="studio" />
      </section>
      <section className="shoji-card" aria-label="Navigation">
        <Breadcrumb items={[{ label: 'Home', href: '#' }, { label: 'Library', href: '#' }, { label: 'Components' }]} />
        <Tabs ariaLabel="Gallery tabs" tabs={[{ id: 'one', label: 'One', content: 'First panel' }, { id: 'two', label: 'Two', content: 'Second panel' }]} />
      </section>
      <Modal open={open} title="A quiet dialog" primaryLabel="Okay" onClose={() => setOpen(false)} onSubmit={() => setOpen(false)}>
        Modals use the same tokens as everything else.
      </Modal>
    </div>
  )
}
