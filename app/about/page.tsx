import { Authors, allAuthors } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import AuthorLayout from '@/layouts/AuthorLayout'
import { coreContent } from 'pliny/utils/contentlayer'
import { genPageMetadata } from 'app/seo'
import appConfig from '@/data/appConfig'
import { notFound } from 'next/navigation'

export const metadata = genPageMetadata({
  title: 'About',
  description:
    'Dani Alvarez — AI Full-Stack Developer with 14+ years engineering production software, now building production-grade AI: RAG pipelines, agentic systems, and full-stack platforms. Independent contractor, remote-first.',
})

export default function Page() {
  if (!appConfig.features.about) {
    notFound()
  }

  const author = allAuthors.find((p) => p.slug === 'default') as Authors
  const mainContent = coreContent(author)

  return (
    <>
      <AuthorLayout content={mainContent}>
        <MDXLayoutRenderer code={author.body.code} />
      </AuthorLayout>
    </>
  )
}
