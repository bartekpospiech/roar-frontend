type FooterLinkProps = {
  name: string
  id: string
  path: string
}[]

export const footerLinksSchema: FooterLinkProps = [
  { name: 'help', id: crypto.randomUUID(), path: '/' },
  { name: 'send_feedback', id: crypto.randomUUID(), path: '/' },
  { name: 'privacy_policy', id: crypto.randomUUID(), path: '/' },
  { name: 'terms_of_service', id: crypto.randomUUID(), path: '/' },
]
