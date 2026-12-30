import {render, screen} from '@testing-library/react'
import {describe, expect, it} from 'vitest'
import {TableOfContents} from './TableOfContents'

describe('TableOfContents', () => {
  it('provides named navigation without a complementary landmark inside main', () => {
    render(
      <main>
        <article>
          <TableOfContents headings={[{depth: 2, id: 'usage', value: 'Usage'}]} />
        </article>
      </main>,
    )

    expect(screen.getByRole('navigation', {name: 'Table of contents'})).toBeInTheDocument()
    expect(screen.getByRole('link', {name: 'Usage'})).toHaveAttribute('href', '#usage')
    expect(screen.getByRole('article').querySelector('aside')).toBeNull()
  })
})
