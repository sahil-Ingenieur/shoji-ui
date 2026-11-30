import type { ReactNode } from 'react'
import { RadioButton, RadioButtonGroup } from '@carbon/react'
import classnames from 'classnames'

export interface RadioOption {
  label: string
  value: string
}

export interface RadioProps {
  legend: ReactNode
  name: string
  options: RadioOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: 'horizontal' | 'vertical'
  error?: string
  className?: string
}

/** A radio group: Carbon requires radios to be grouped, so the group is the component. */
export function Radio({ legend, name, options, value, defaultValue, onValueChange, orientation = 'vertical', error, className }: RadioProps) {
  return (
    <RadioButtonGroup
      legendText={legend}
      name={name}
      orientation={orientation}
      valueSelected={value}
      defaultSelected={defaultValue}
      invalid={Boolean(error)}
      invalidText={error}
      onChange={(next: string) => onValueChange?.(next)}
      className={classnames('shoji-radio', className)}
    >
      {options.map((option) => (
        <RadioButton key={option.value} id={`${name}-${option.value}`} labelText={option.label} value={option.value} />
      ))}
    </RadioButtonGroup>
  )
}
