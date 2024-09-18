type FooterLinkProps = {
  name: string
  id: string
  path: string
}[]

export const footerLinksSchema: FooterLinkProps = [
  { name: 'information_notice', id: crypto.randomUUID(), path: '/' },
  { name: 'license_agreement', id: crypto.randomUUID(), path: '/' },
]
