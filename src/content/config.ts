import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const blog = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
    schema: z.object({
        title: z.coerce.string(),
        description: z.coerce.string(),
        pubDate: z.coerce.string(),

    })
});

export const collections = { blog }
