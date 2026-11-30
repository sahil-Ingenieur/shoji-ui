import { useState } from 'react'
import { z } from 'zod'
import { Breadcrumb, Button, Modal, Tabs } from '../../components'
import { SchemaForm } from '../../forms'
import type { FieldMeta } from '../../forms'
import { sleep } from '../shared'

const profileSchema = z.object({
  name: z.string().trim().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email address'),
  timezone: z.string().min(1, 'Choose a timezone'),
  bio: z.string().max(160, 'Keep it under 160 characters').optional(),
})
const profileFields: FieldMeta[] = [
  { name: 'name', label: 'Name' },
  { name: 'email', label: 'Email', type: 'email' },
  {
    name: 'timezone',
    label: 'Timezone',
    type: 'select',
    placeholder: 'Choose…',
    options: [
      { label: 'Toronto (UTC−5)', value: 'America/Toronto' },
      { label: 'London (UTC+0)', value: 'Europe/London' },
      { label: 'Tokyo (UTC+9)', value: 'Asia/Tokyo' },
    ],
  },
  { name: 'bio', label: 'Short bio', type: 'textarea', helpText: 'Up to 160 characters.' },
]

const notifySchema = z.object({ digest: z.boolean(), mentions: z.boolean(), cadence: z.enum(['daily', 'weekly']) })
const notifyFields: FieldMeta[] = [
  { name: 'digest', label: 'Email digest', type: 'switch' },
  { name: 'mentions', label: 'Mention alerts', type: 'switch' },
  { name: 'cadence', label: 'Digest cadence', type: 'radio', options: [{ label: 'Daily', value: 'daily' }, { label: 'Weekly', value: 'weekly' }] },
]

export interface SettingsProps {
  onDeleteAccount?: () => void | Promise<void>
}

export function Settings({ onDeleteAccount = () => sleep(300) }: SettingsProps) {
  const [confirming, setConfirming] = useState(false)
  const [deleted, setDeleted] = useState(false)

  return (
    <div className="shoji-page">
      <div>
        <Breadcrumb items={[{ label: 'Home', href: '#' }, { label: 'Settings' }]} />
        <h1 className="shoji-page__title">Settings</h1>
        <p className="shoji-page__lede">Manage your profile and how we reach you.</p>
      </div>
      <Tabs
        ariaLabel="Settings sections"
        tabs={[
          {
            id: 'profile',
            label: 'Profile',
            content: (
              <div className="shoji-card">
                <SchemaForm
                  schema={profileSchema}
                  fields={profileFields}
                  onSubmit={() => sleep(500)}
                  submitLabel="Save profile"
                  successMessage="Profile saved."
                  defaultValues={{ name: 'Aiko Tanaka', email: 'aiko@example.com', timezone: 'America/Toronto', bio: '' }}
                />
              </div>
            ),
          },
          {
            id: 'notifications',
            label: 'Notifications',
            content: (
              <div className="shoji-card">
                <SchemaForm
                  schema={notifySchema}
                  fields={notifyFields}
                  onSubmit={() => sleep(400)}
                  submitLabel="Save preferences"
                  successMessage="Preferences saved."
                  defaultValues={{ digest: true, mentions: false, cadence: 'weekly' }}
                />
              </div>
            ),
          },
          {
            id: 'danger',
            label: 'Account',
            content: (
              <div className="shoji-card">
                <p>{deleted ? 'Your account has been scheduled for deletion.' : 'Deleting your account removes your data after 30 days.'}</p>
                <Button variant="danger" onClick={() => setConfirming(true)} disabled={deleted}>Delete account</Button>
              </div>
            ),
          },
        ]}
      />
      <Modal
        open={confirming}
        title="Delete account?"
        danger
        primaryLabel="Delete"
        onClose={() => setConfirming(false)}
        onSubmit={async () => {
          await onDeleteAccount()
          setDeleted(true)
          setConfirming(false)
        }}
      >
        This cannot be undone after 30 days.
      </Modal>
    </div>
  )
}
