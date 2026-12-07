import type { KirbyQuerySchema } from 'kirby-types'

export interface KirbySiteData {
  title: string
  description: string
  children: {
    uri: string
    title: string
    isListed: boolean
  }[]
  footer: {
    uri: string
    title: string
  }[]
  cover?: {
    url: string
  }
}

export const siteQuery = {
  query: 'site',
  select: {
    title: true,
    description: true,
    children: {
      query: 'site.children',
      select: ['uri', 'title', 'isListed'],
    },
    cover: {
      query: 'site.cover.toFile?.thumb("cover")',
      select: ['url'],
    },
    footer: {
      query: 'site.footer.toPages',
      select: ['uri', 'title'],
    },
  },
} satisfies KirbyQuerySchema
