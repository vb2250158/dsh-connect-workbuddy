import type { MessageSource } from '@deepseek-ai/dsh-llm/types'
import { expectTypeOf, it } from 'vitest'

it('exposes the bridge and continue sources through the DSH type entrypoint', () => {
  expectTypeOf<Extract<MessageSource, { kind: 'codebuddy-bridge' }>>()
    .toEqualTypeOf<{ kind: 'codebuddy-bridge' }>()
  expectTypeOf<Extract<MessageSource, { kind: 'workbuddy-continue' }>>()
    .toEqualTypeOf<{ kind: 'workbuddy-continue'; form: 'notice'; summary: string }>()
})
