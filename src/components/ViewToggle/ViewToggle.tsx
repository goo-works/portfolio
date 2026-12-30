
import styles from '@/components/ViewToggle/ViewToggle.module.css'

export type ViewType = 'card' | 'list';

type ViewToggleProps = {
  view: ViewType
  onChange: (view: ViewType) => void
}

const viewOptions = [
  {
    view: 'card',
    label: 'Card view',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="6" rx="1" />
        <rect x="3" y="14" width="18" height="6" rx="1" />
      </svg>
    ),
  },
  {
    view: 'list',
    label: 'List view',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M8 6h13M8 12h13M8 18h13" />
        <circle cx="3.5" cy="6" r=".5" fill="currentColor" />
        <circle cx="3.5" cy="12" r=".5" fill="currentColor" />
        <circle cx="3.5" cy="18" r=".5" fill="currentColor" />
      </svg>
    ),
  },
] as const

export const ViewToggle = ({
  view,
  onChange,
}: ViewToggleProps) => {
  return (
    <div className={styles.viewToggle}>
      {viewOptions.map((option) => (
        <button
          key={option.view}
          type="button"
          className={`${styles.button} ${
            view === option.view ? styles.active : ''
          }`}
          onClick={() => onChange(option.view)}
          aria-label={option.label}
          aria-pressed={view === option.view}
        >
          {option.icon}
        </button>
      ))}
    </div>
  )
}
