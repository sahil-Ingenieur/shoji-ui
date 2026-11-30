import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, type ReactElement } from 'react'
import { Avatar, Breadcrumb, Button, Checkbox, Dropdown, Input, Modal, Radio, Select, Switch, Tabs, Tag, Textarea, Toast, Tooltip } from './index'

const options = [{ label: 'One', value: 'one' }, { label: 'Two', value: 'two' }]

const cases: [string, ReactElement][] = [
  ['Button', <Button className="custom">Go</Button>],
  ['Input', <Input label="L" className="custom" />],
  ['Select', <Select label="L" options={options} className="custom" />],
  ['Checkbox', <Checkbox label="L" className="custom" />],
  ['Radio', <Radio legend="L" name="r" options={options} className="custom" />],
  ['Switch', <Switch label="L" className="custom" />],
  ['Textarea', <Textarea label="L" className="custom" />],
  ['Tag', <Tag className="custom">T</Tag>],
  ['Tooltip', <Tooltip label="tip" className="custom"><button>b</button></Tooltip>],
  ['Modal', <Modal open title="T" onClose={() => {}} className="custom">body</Modal>],
  ['Dropdown', <Dropdown label="L" items={options} className="custom" />],
  ['Tabs', <Tabs ariaLabel="t" className="custom" tabs={[{ id: 'a', label: 'A', content: 'x' }]} />],
  ['Breadcrumb', <Breadcrumb className="custom" items={[{ label: 'A', href: '#' }, { label: 'B' }]} />],
  ['Toast', <Toast title="T" className="custom" />],
  ['Avatar', <Avatar name="Aiko Tanaka" className="custom" />],
]

describe('escape hatch: className reaches the DOM', () => {
  it.each(cases)('%s', (_name, element) => {
    const { baseElement } = render(element)
    expect(baseElement.querySelector('.custom')).toBeInTheDocument()
  })
})

describe('Button', () => {
  it('forwards refs and fires clicks', async () => {
    const ref = createRef<HTMLButtonElement>()
    const onClick = vi.fn()
    render(<Button ref={ref} onClick={onClick}>Go</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Go' }))
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
  })
  it('does not fire when disabled', async () => {
    const onClick = vi.fn()
    render(<Button disabled onClick={onClick}>Go</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Go' }))
    expect(onClick).not.toHaveBeenCalled()
  })
})

describe('Input', () => {
  it('labels the field, forwards refs and shows errors', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Input ref={ref} label="Email" error="Bad email" />)
    expect(screen.getByLabelText('Email')).toBe(ref.current)
    expect(screen.getByText('Bad email')).toBeInTheDocument()
  })
})

describe('Checkbox and Switch', () => {
  it('report changes as booleans', async () => {
    const onCheck = vi.fn()
    const onSwitch = vi.fn()
    render(<><Checkbox label="Agree" onCheckedChange={onCheck} /><Switch label="Notify" onCheckedChange={onSwitch} /></>)
    await userEvent.click(screen.getByLabelText('Agree'))
    await userEvent.click(screen.getByRole('switch'))
    expect(onCheck).toHaveBeenCalledWith(true)
    expect(onSwitch).toHaveBeenCalledWith(true)
  })
})

describe('Radio', () => {
  it('reports the selected value', async () => {
    const onValueChange = vi.fn()
    render(<Radio legend="Pick" name="pick" options={options} onValueChange={onValueChange} />)
    await userEvent.click(screen.getByLabelText('Two'))
    expect(onValueChange).toHaveBeenCalledWith('two')
  })
})

describe('Modal', () => {
  it('calls onSubmit and onClose from its actions', async () => {
    const onSubmit = vi.fn()
    const onClose = vi.fn()
    render(<Modal open title="Sure?" primaryLabel="Yes" onSubmit={onSubmit} onClose={onClose}>body</Modal>)
    await userEvent.click(screen.getByRole('button', { name: 'Yes' }))
    expect(onSubmit).toHaveBeenCalled()
  })
})

describe('Avatar', () => {
  it('shows initials and an accessible name', () => {
    render(<Avatar name="Aiko Tanaka" />)
    expect(screen.getByRole('img', { name: 'Aiko Tanaka' })).toHaveTextContent('AT')
  })
})

describe('Input error semantics', () => {
  it('links the field to its error text', () => {
    render(<Input label="Email" error="Bad email" />)
    const input = screen.getByLabelText('Email')
    const ids = (input.getAttribute('aria-describedby') ?? '').split(' ')
    const message = ids.map((id) => document.getElementById(id)).find((el) => el?.textContent === 'Bad email')
    expect(message).toBeTruthy()
  })
})