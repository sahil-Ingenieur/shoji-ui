import { useId, type ReactNode } from 'react'
import { Dropdown as CarbonDropdown } from '@carbon/react'
import classnames from 'classnames'

export interface DropdownItem {
  label: string
  value: string
}

export interface DropdownProps {
  label: ReactNode
  items: DropdownItem[]
  value?: string | null
  defaultValue?: string
  placeholder?: string
  onValueChange?: (value: string) => void
  error?: string
  disabled?: boolean
  id?: string
  className?: string
}

export function Dropdown({ label, items, value, defaultValue, placeholder = 'Choose an option', onValueChange, error, disabled, id, className }: DropdownProps) {
  const autoId = useId()
  const find = (v?: string | null) => (v ? items.find((item) => item.value === v) ?? null : null)
  const controlled = value !== undefined ? { selectedItem: find(value) } : { initialSelectedItem: find(defaultValue) }
  return (
    <CarbonDropdown
      id={id ?? autoId}
      titleText={label}
      label={placeholder}
      items={items}
      itemToString={(item: DropdownItem | null) => item?.label ?? ''}
      invalid={Boolean(error)}
      invalidText={error}
      disabled={disabled}
      onChange={({ selectedItem }: { selectedItem: DropdownItem | null }) => selectedItem && onValueChange?.(selectedItem.value)}
      className={classnames('shoji-dropdown', className)}
      {...controlled}
    />
  )
}
