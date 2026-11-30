import type { Meta, StoryObj } from '@storybook/react-vite'
import { MultiStepForm } from './MultiStepForm'


const meta = {
  title: 'Templates/MultiStepForm',
  component: MultiStepForm,
  parameters: { layout: 'fullscreen' },
  
} satisfies Meta<typeof MultiStepForm>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
