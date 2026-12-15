import './seal-button.css'

/* Gold wax-seal button with embossed botanical sprig. */
export default function SealButton({ onClick, label = 'Open invitation', size = 120 }) {
  return (
    <button className="seal" style={{ '--size': `${size}px` }} onClick={onClick} aria-label={label}>
      <span className="seal__rim" />
      <span className="seal__face">
        <svg className="seal__icon" viewBox="0 0 64 64" aria-hidden="true">
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 58 V24" strokeWidth="2" />
            {/* leaves */}
            <path d="M32 50 C24 50 20 45 20 39 C27 39 32 43 32 50Z" fill="currentColor" />
            <path d="M32 50 C40 50 44 45 44 39 C37 39 32 43 32 50Z" fill="currentColor" />
            <path d="M32 40 C25 40 22 36 22 31 C28 31 32 34 32 40Z" fill="currentColor" />
            <path d="M32 40 C39 40 42 36 42 31 C36 31 32 34 32 40Z" fill="currentColor" />
            {/* buds */}
            <path d="M32 24 C28 21 27 17 29 14" strokeWidth="1.6" />
            <path d="M32 24 C36 21 37 17 35 14" strokeWidth="1.6" />
            <circle cx="32" cy="9" r="2.6" fill="currentColor" />
            <circle cx="29" cy="13" r="2.2" fill="currentColor" />
            <circle cx="35" cy="13" r="2.2" fill="currentColor" />
            <circle cx="25" cy="22" r="1.8" fill="currentColor" />
            <circle cx="39" cy="22" r="1.8" fill="currentColor" />
          </g>
        </svg>
      </span>
    </button>
  )
}
