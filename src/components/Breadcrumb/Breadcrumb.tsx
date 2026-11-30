import { Breadcrumb as CarbonBreadcrumb, BreadcrumbItem } from '@carbon/react'
import classnames from 'classnames'

export interface BreadcrumbEntry {
  label: string
  href?: string
}

export interface BreadcrumbProps {
  items: BreadcrumbEntry[]
  className?: string
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <CarbonBreadcrumb className={classnames('shoji-breadcrumb', className)} aria-label="Breadcrumb">
      {items.map((item, index) => {
        const current = index === items.length - 1
        return (
          <BreadcrumbItem key={`${item.label}-${index}`} href={current ? undefined : item.href} isCurrentPage={current}>
            {item.label}
          </BreadcrumbItem>
        )
      })}
    </CarbonBreadcrumb>
  )
}
