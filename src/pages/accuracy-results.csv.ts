import { FIELDS, MISREADS_BY_TYPE } from '../data/site'

export const GET = () =>
  new Response(['document,field,example_misreads_per_1000', ...MISREADS_BY_TYPE.flatMap((t) => t.misreads.map((n, i) => `${t.name},${FIELDS[i]},${n}`))].join('\n') + '\n')
