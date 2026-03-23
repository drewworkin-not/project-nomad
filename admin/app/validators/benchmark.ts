import vine from '@vinejs/vine'

export const runBenchmarkValidator = vine.compile(
  vine.object({
    benchmark_type: vine.enum(['full', 'system', 'ai']).optional(),
  })
)

export const submitBenchmarkValidator = vine.compile(
  vine.object({
    benchmark_id: vine.string().optional(),
  })
)

export const updateBenchmarkSettingsSchema = vine.compile(
  vine.object({
    allow_anonymous_submission: vine.boolean().optional(),
  })
)
