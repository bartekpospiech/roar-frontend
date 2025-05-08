type FooterLinkProps = {
  name: string
  id: string
  path: string
}[]

export const footerLinksSchema: FooterLinkProps = [
  { name: 'privacy_statement', id: crypto.randomUUID(), path: '/privacy-statement' },
]
