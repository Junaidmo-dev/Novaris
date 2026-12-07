import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'
export default defineConfig({ collections: { industries: defineCollection({ label: 'Industries', body: false, titleField: 'title', schema: z.object({ title: z.string(), description: fields.textarea(), status: z.enum(['draft', 'published']) }) }) } })
