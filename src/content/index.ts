import type { Subject, Topic } from './types'
import { calcolo } from './calcolo'

const fisica: Subject = { id: 'fisica', name: 'Fisica', desc: 'Meccanica, onde, campi', color: '#5bc8f0', glyph: '⌀', topics: [] }
const chimica: Subject = { id: 'chimica', name: 'Chimica', desc: 'Reazioni, legami, equilibri', color: '#f0985c', glyph: '⬡', topics: [] }
const statistica: Subject = { id: 'statistica', name: 'Statistica', desc: 'Distribuzioni, inferenza', color: '#c98cf0', glyph: 'σ', topics: [] }

export const subjects: Subject[] = [calcolo, fisica, chimica, statistica]

const byId = new Map(subjects.map((s) => [s.id, s]))
export const getSubject = (id: string): Subject | undefined => byId.get(id)
export const getTopic = (subjectId: string, topicId: string): Topic | undefined =>
  getSubject(subjectId)?.topics.find((t) => t.id === topicId)

/** ponytail: progresso demo finché non c'è persistenza utente (F3 lo sostituisce). */
export const DEMO_PROGRESS: Record<string, number> = { calcolo: 25, fisica: 0, chimica: 0, statistica: 0 }
