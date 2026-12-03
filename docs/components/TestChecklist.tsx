import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

/**
 * Local-only (browser localStorage), per-page checklist state for manual
 * testing docs under /internal/testing. Nothing here is submitted anywhere
 * or persisted server-side — it exists purely so a tester can check items
 * off in one tab while performing the test in another, and have that state
 * survive a reload/revisit without needing a backend.
 *
 * Usage in an .mdx page:
 *
 *   import { TestChecklistProvider, TestStep, TestProgress } from '../../../components/TestChecklist'
 *
 *   <TestChecklistProvider storageKey="subscription">
 *     <TestProgress />
 *     ...
 *     <TestStep id="checkout-happy-1">Visit the public pricing page.</TestStep>
 *   </TestChecklistProvider>
 *
 * `storageKey` scopes localStorage per page (e.g. "subscription",
 * "hairscope-admin", "iam") so the same step id used on two different pages
 * never collides. `id` must be unique within one page — it's the actual
 * localStorage key suffix, so keep it stable once a step exists (renaming
 * an id resets that one step's checked state, nothing else).
 */

interface ChecklistState {
  [id: string]: boolean
}

interface ChecklistContextValue {
  state: ChecklistState
  toggle: (id: string) => void
  reset: () => void
}

const ChecklistContext = createContext<ChecklistContextValue | null>(null)

function storageKeyFor(namespace: string) {
  return `hairscope-manual-testing:${namespace}`
}

export function TestChecklistProvider({
  storageKey,
  children
}: {
  storageKey: string
  children: React.ReactNode
}) {
  const [state, setState] = useState<ChecklistState>({})
  const [hydrated, setHydrated] = useState(false)

  // Read persisted state once on mount (client-only — localStorage doesn't
  // exist during SSG). Until this runs, everything renders unchecked so the
  // static/pre-rendered HTML is deterministic; the real state swaps in
  // immediately after hydration, same pattern as any client-persisted UI.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKeyFor(storageKey))
      if (raw) setState(JSON.parse(raw))
    } catch {
      // Corrupt or inaccessible localStorage (private browsing, quota, bad
      // JSON from a manual edit) — fall back to an empty checklist rather
      // than breaking the page.
    }
    setHydrated(true)
  }, [storageKey])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(storageKeyFor(storageKey), JSON.stringify(state))
    } catch {
      // Ignore write failures (quota exceeded, private browsing) — the
      // checklist still works for the current page load, it just won't
      // persist across reloads.
    }
  }, [state, storageKey, hydrated])

  const toggle = useCallback((id: string) => {
    setState((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const reset = useCallback(() => {
    setState({})
  }, [])

  const value = useMemo(() => ({ state, toggle, reset }), [state, toggle, reset])

  return <ChecklistContext.Provider value={value}>{children}</ChecklistContext.Provider>
}

function useChecklist(): ChecklistContextValue {
  const ctx = useContext(ChecklistContext)
  if (!ctx) {
    throw new Error('TestStep/TestProgress must be used inside a TestChecklistProvider')
  }
  return ctx
}

/** One checkable line item — wraps the expected-result text passed as children. */
export function TestStep({ id, children }: { id: string; children: React.ReactNode }) {
  const { state, toggle } = useChecklist()
  const checked = !!state[id]

  return (
    <label
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.5rem',
        margin: '0.35rem 0',
        cursor: 'pointer',
        opacity: checked ? 0.6 : 1
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => toggle(id)}
        style={{ marginTop: '0.2rem', flexShrink: 0, cursor: 'pointer' }}
      />
      <span style={{ textDecoration: checked ? 'line-through' : 'none' }}>{children}</span>
    </label>
  )
}

/**
 * Optional progress summary + reset button for the top of a page. Counts
 * every TestStep rendered so far this page load — since Nextra pre-renders
 * the whole page, this reflects the FULL page's steps once mounted, not
 * just what's currently scrolled into view.
 */
export function TestProgress({ total }: { total: number }) {
  const { state, reset } = useChecklist()
  const done = Object.values(state).filter(Boolean).length

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '0.6rem 1rem',
        margin: '1rem 0',
        borderRadius: '8px',
        border: '1px solid #e5e7eb',
        background: 'rgba(127,127,127,0.05)',
        fontSize: '0.9rem'
      }}
    >
      <strong>
        {done} / {total} checked
      </strong>
      <button
        type="button"
        onClick={() => {
          if (window.confirm('Clear all checked steps on this page?')) reset()
        }}
        style={{
          padding: '0.2rem 0.6rem',
          borderRadius: '6px',
          border: '1px solid #e5e7eb',
          background: 'transparent',
          cursor: 'pointer',
          fontSize: '0.85rem'
        }}
      >
        Reset this page
      </button>
      <span style={{ opacity: 0.6 }}>Saved only in this browser — not shared or submitted anywhere.</span>
    </div>
  )
}
