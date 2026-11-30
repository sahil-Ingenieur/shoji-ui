import { Avatar, Tag } from '../../components'
import type { TagTone } from '../../components/Tag/Tag'

export interface Stat {
  label: string
  value: string
  note: string
}
export interface Activity {
  id: string
  who: string
  what: string
  when: string
  status: string
  tone: TagTone
}

const defaultStats: Stat[] = [
  { label: 'Active projects', value: '12', note: '3 due this week' },
  { label: 'Open reviews', value: '7', note: '2 waiting on you' },
  { label: 'Release health', value: '99.4%', note: 'Last 30 days' },
]
const defaultActivity: Activity[] = [
  { id: '1', who: 'Aiko Tanaka', what: 'published the spring tokens', when: '2h ago', status: 'Shipped', tone: 'success' },
  { id: '2', who: 'Ken Mori', what: 'requested review on checkout flow', when: '5h ago', status: 'Review', tone: 'accent' },
  { id: '3', who: 'Yui Sato', what: 'reported a focus-ring regression', when: 'Yesterday', status: 'Blocked', tone: 'danger' },
  { id: '4', who: 'Ren Ito', what: 'archived the winter campaign', when: '2 days ago', status: 'Done', tone: 'neutral' },
]

export interface DashboardHomeProps {
  userName?: string
  stats?: Stat[]
  activity?: Activity[]
}

export function DashboardHome({ userName = 'Aiko', stats = defaultStats, activity = defaultActivity }: DashboardHomeProps) {
  return (
    <div className="shoji-page">
      <div>
        <h1 className="shoji-page__title">Good morning, {userName}</h1>
        <p className="shoji-page__lede">Here is where things stand today.</p>
      </div>
<dl className="shoji-stats">
        {stats.map((stat) => (
          <div key={stat.label} className="shoji-card shoji-stat">
            <dt>{stat.label}</dt>
            <dd>
              <span className="shoji-stat__value">{stat.value}</span>
              <small>{stat.note}</small>
            </dd>
          </div>
        ))}
      </dl>
      <section className="shoji-card" aria-labelledby="shoji-activity">
        <h2 id="shoji-activity" style={{ marginTop: 0 }}>Recent activity</h2>
        {activity.length === 0 ? (
          <p>Nothing yet.</p>
        ) : (
          <ul className="shoji-list">
            {activity.map((item) => (
              <li key={item.id}>
                <Avatar name={item.who} />
                <span><strong>{item.who}</strong> {item.what}</span>
                <span className="shoji-list__meta">{item.when}</span>
                <Tag tone={item.tone}>{item.status}</Tag>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
