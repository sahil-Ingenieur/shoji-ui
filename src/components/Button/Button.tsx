import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Button as CarbonButton } from '@carbon/react'
import classnames from 'classnames'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, type = 'button', ...rest },
  ref,
) {
  return <CarbonButton ref={ref} kind={variant} size={size} type={type} className={classnames('shoji-button', className)} {...rest} />
})
