import type { KirbyBlock, KirbyLayout, KirbyQuerySchema } from 'kirby-types'

export interface KirbySharedPageData {
  uri: string
  intendedTemplate: string
  title: string
  customTitle: string
  description: string
  cover?: {
    url: string
  }
}

export interface KirbyPageData extends KirbySharedPageData {
  blocks: KirbyBlock[]
  layouts: KirbyLayout[]
}

export const sharedPageQuerySelects = {
  uri: true,
  intendedTemplate: true,
  title: true,
  customTitle: true,
  description: true,
  cover: {
    query: 'page.cover.or(site.cover).toFile?.thumb("cover")',
    select: ['url'],
  },
} satisfies KirbyQuerySchema['select']

export function getPageQuery(pageId: string): KirbyQuerySchema {
  return {
    query: `page("${pageId}")`,
    select: {
      blocks: 'page.text.toResolvedBlocks',
      layouts: 'page.layout.toResolvedLayouts',
      ...sharedPageQuerySelects,
    },
  }
}
