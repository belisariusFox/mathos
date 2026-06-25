import type { Subject } from '../types'
import { topic as t01 } from './01-limite-intuizione'
import { topic as t02 } from './02-limite-laterale'
import { topic as t03 } from './03-continuita'
import { derivataPendenza as t04 } from './04-derivata-pendenza'
import { topic as t05 } from './05-derivata-come-limite'
import { topic as t06 } from './06-regole-derivazione'
import { topic as t07 } from './07-derivate-notevoli'
import { topic as t08 } from './08-regola-catena'
import { topic as t09 } from './09-massimi-minimi'
import { topic as t10 } from './10-integrale-area'
import { topic as t11 } from './11-teorema-fondamentale'
import { topic as t12 } from './12-concavita-flessi'

export const calcolo: Subject = {
  id: 'calcolo',
  name: 'Calcolo',
  desc: 'Limiti, derivate, integrali',
  color: '#bff35e',
  glyph: '∫',
  topics: [t01, t02, t03, t04, t05, t06, t07, t08, t09, t10, t11, t12],
}
