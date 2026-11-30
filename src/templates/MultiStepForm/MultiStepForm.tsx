import { useState } from 'react'
import { z } from 'zod'
import { Button } from '../../components'
import { Form, FormField, SubmitButton, useShojiForm } from '../../forms'
import { sleep } from '../shared'

const schema = z.object({
  company: z.string().trim().min(2, 'Company name is required'),
  email: z.string().min(1, 'Work email is required').email('Enter a valid email address'),
  plan: z.string().min(1, 'Choose a plan'),
  seats: z.coerce.number({ invalid_type_error: 'Enter a number' }).int('Whole seats only').min(1, 'At least 1 seat').max(500, 'Contact us above 500'),
  updates: z.boolean(),
})
export type OnboardingValues = z.infer<typeof schema>

const steps = [
  { title: 'Company', fields: ['company', 'email'] as const },
  { title: 'Plan', fields: ['plan', 'seats', 'updates'] as const },
  { title: 'Review', fields: [] as const },
]

const plans = [
  { label: 'Studio', value: 'studio' },
  { label: 'Team', value: 'team' },
  { label: 'Enterprise', value: 'enterprise' },
]

export interface MultiStepFormProps {
  onSubmit?: (values: OnboardingValues) => void | Promise<void>
}

export function MultiStepForm({ onSubmit = () => sleep(800) }: MultiStepFormProps) {
  const [step, setStep] = useState(0)
  const form = useShojiForm(schema, { company: '', email: '', plan: '', seats: 5, updates: true })

  const next = async () => {
    const valid = await form.trigger([...(steps[step]?.fields ?? [])])
    if (valid) setStep((current) => Math.min(current + 1, steps.length - 1))
  }
  const values = form.getValues()

  return (
    <div className="shoji-page">
      <div>
        <h1 className="shoji-page__title">Set up your workspace</h1>
        <p className="shoji-page__lede">Three short steps. You can change everything later.</p>
      </div>
      <div className="shoji-card">
        <ol className="shoji-steps" aria-label="Progress">
          {steps.map((item, index) => (
            <li key={item.title} aria-current={index === step ? 'step' : undefined}>{index + 1}. {item.title}</li>
          ))}
        </ol>
        <Form form={form} onSubmit={onSubmit} successMessage="Workspace created. Welcome aboard.">
          {step === 0 && (
            <>
              <FormField name="company" label="Company" autoComplete="organization" />
              <FormField name="email" label="Work email" type="email" autoComplete="email" />
            </>
          )}
          {step === 1 && (
            <>
              <FormField name="plan" label="Plan" type="dropdown" options={plans} placeholder="Choose a plan" />
              <FormField name="seats" label="Seats" type="number" helpText="Between 1 and 500." />
              <FormField name="updates" label="Send me product updates" type="switch" />
            </>
          )}
          {step === 2 && (
            <dl className="shoji-review">
              <dt>Company</dt><dd>{values.company}</dd>
              <dt>Email</dt><dd>{values.email}</dd>
              <dt>Plan</dt><dd>{plans.find((p) => p.value === values.plan)?.label ?? values.plan}</dd>
              <dt>Seats</dt><dd>{String(values.seats)}</dd>
              <dt>Updates</dt><dd>{values.updates ? 'Yes' : 'No'}</dd>
            </dl>
          )}
          <div className="shoji-actions">
            {step > 0 && <Button variant="tertiary" onClick={() => setStep((s) => s - 1)}>Back</Button>}
            {step < steps.length - 1 ? <Button onClick={next}>Continue</Button> : <SubmitButton pendingLabel="Creating…">Create workspace</SubmitButton>}
          </div>
        </Form>
      </div>
    </div>
  )
}
