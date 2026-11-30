import type { ReactNode } from 'react'
import { Tab, TabList, TabPanel, TabPanels, Tabs as CarbonTabs } from '@carbon/react'
import classnames from 'classnames'

export interface TabItem {
  id: string
  label: string
  content: ReactNode
}

export interface TabsProps {
  tabs: TabItem[]
  ariaLabel: string
  className?: string
}

export function Tabs({ tabs, ariaLabel, className }: TabsProps) {
  return (
    <CarbonTabs>
      <TabList aria-label={ariaLabel} className={classnames('shoji-tabs', className)}>
        {tabs.map((tab) => (
          <Tab key={tab.id}>{tab.label}</Tab>
        ))}
      </TabList>
      <TabPanels>
        {tabs.map((tab) => (
          <TabPanel key={tab.id}>{tab.content}</TabPanel>
        ))}
      </TabPanels>
    </CarbonTabs>
  )
}
