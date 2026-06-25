import { lazy, Suspense, useState } from 'react'
import { C } from './theme'
import Dashboard from './screens/Dashboard'
import TopicList from './screens/TopicList'
import TopicView from './screens/Topic'
import Quiz from './screens/Quiz'
import Simulations from './screens/Simulations'

// Playground tira dentro mathjs (~640KB): caricalo solo all'apertura.
const Playground = lazy(() => import('./screens/Playground'))

export type Route =
  | { view: 'dashboard' }
  | { view: 'topics'; subjectId: string }
  | { view: 'topic'; subjectId: string; topicId: string }
  | { view: 'quiz'; subjectId: string; topicId: string }
  | { view: 'playground' }
  | { view: 'simulazioni' }

const NAV: { id: string; label: string; route: Route }[] = [
  { id: 'dashboard', label: 'Dashboard', route: { view: 'dashboard' } },
  { id: 'playground', label: 'Playground', route: { view: 'playground' } },
  { id: 'simulazioni', label: 'Simulazioni', route: { view: 'simulazioni' } },
]

// dashboard/topics/topic/quiz sono tutti "sotto" la voce Dashboard.
const UNDER_DASHBOARD = ['dashboard', 'topics', 'topic', 'quiz']

export default function App() {
  const [route, setRoute] = useState<Route>({ view: 'dashboard' })
  const activeNav = UNDER_DASHBOARD.includes(route.view) ? 'dashboard' : route.view

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', background: C.bg, color: C.text, fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
      <aside style={{ width: 240, flexShrink: 0, borderRight: `1px solid ${C.line}`, background: C.bg2, display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh' }}>
        <div style={{ padding: '26px 22px 22px', display: 'flex', alignItems: 'center', gap: 11 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: C.lime, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.bg, fontWeight: 700, fontSize: 17, fontFamily: C.mono }}>∂</div>
          <div style={{ fontWeight: 600, fontSize: 18, letterSpacing: '-.02em' }}>Mathos</div>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '8px 12px' }}>
          {NAV.map((item) => {
            const active = activeNav === item.id
            return (
              <button key={item.id} className="nav-btn" onClick={() => setRoute(item.route)} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 14px', borderRadius: 9, border: 'none', background: active ? C.raised : 'transparent', color: active ? C.text : C.dim, fontFamily: 'inherit', fontSize: 14, fontWeight: 500, cursor: 'pointer', textAlign: 'left', width: '100%' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', flexShrink: 0, background: active ? C.lime : '#3a414b' }} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div style={{ marginTop: 'auto', padding: 18, borderTop: `1px solid ${C.line}` }}>
          <div style={{ background: C.panel, border: '1px solid rgba(255,255,255,.06)', borderRadius: 12, padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#bff35e,#5bc8f0)', flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Giulia R.</div>
                <div style={{ fontSize: 11, color: C.dim, fontFamily: C.mono }}>livello 7 · 1240 xp</div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="scrl" style={{ flex: 1, minWidth: 0, height: '100vh', overflowY: 'auto' }}>
        {route.view === 'dashboard' && <Dashboard setRoute={setRoute} />}
        {route.view === 'topics' && <TopicList subjectId={route.subjectId} setRoute={setRoute} />}
        {route.view === 'topic' && <TopicView subjectId={route.subjectId} topicId={route.topicId} setRoute={setRoute} />}
        {route.view === 'quiz' && <Quiz subjectId={route.subjectId} topicId={route.topicId} setRoute={setRoute} />}
        {route.view === 'playground' && (
          <Suspense fallback={<div style={{ padding: 48, color: C.dim, fontFamily: C.mono, fontSize: 13 }}>Carico il playground…</div>}>
            <Playground />
          </Suspense>
        )}
        {route.view === 'simulazioni' && <Simulations />}
      </main>
    </div>
  )
}
