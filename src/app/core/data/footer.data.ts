import type { FooterColumn, FooterLink, SocialProfile } from '../models/editorial.model'

const noStore = 'The product listings are illustrative. This preview does not accept or process orders.'

export const footerColumns: readonly FooterColumn[] = [
  {
    title: 'Shop',
    links: [
      { label: 'Clothing', href: '/shop/clothing', arrow: true },
      { label: 'Handicrafts', href: '/shop/handicrafts', arrow: true },
      { label: 'Home & Living', href: '/shop/home-furnishing' },
      { label: 'Collections', href: '#collections' },
      { label: 'Best Sellers', detail: noStore },
      { label: 'New Arrivals', detail: noStore },
      { label: 'Offers', detail: 'There are no active offers in this preview.' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Our Artisans', href: '#artisans' },
      { label: 'GI Heritage Collection', detail: 'No certification claims or GI product listings are published in this preview.' },
      { label: 'Stories from Odisha', href: '#stories-of-odisha' },
      { label: 'Sell on ODOP', href: '/become-a-seller' },
      {
        label: 'About ODOP',
        detail:
          'ODOP stands for One District, One Product. This website introduces Odisha’s textiles, handicrafts and regional traditions. Its concept photography does not depict verified artisan profiles.',
      },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Centre', detail: 'You can browse the craft stories, district guide and artisan features without an account.' },
      { label: 'Track Your Order', detail: noStore },
      { label: 'Returns & Refunds', detail: noStore },
      {
        label: 'FAQs',
        detail:
          'Is this a shop? Not yet. This is an editorial preview of Odisha’s crafts. Is the newsletter active? No, the form only demonstrates email validation.',
      },
      { label: 'Contact Us', detail: 'Official contact information has not been published in this preview.' },
    ],
  },
]

export const footerPolicies: readonly FooterLink[] = [
  {
    label: 'Privacy Policy',
    detail:
      'The newsletter preview does not save email addresses or send messages. An official privacy policy will be needed before a live subscription service is linked.',
  },
  { label: 'Terms of Use', detail: 'This preview is for informational purposes. Official terms have not yet been published.' },
  { label: 'Shipping Policy', detail: noStore },
  { label: 'Return Policy', detail: noStore },
]

export const footerSocial: readonly SocialProfile[] = [
  {
    label: 'WhatsApp',
    stroke:
      'M20.5 11.7a8.5 8.5 0 0 1-12.5 7.5L4 20l.8-4A8.5 8.5 0 1 1 20.5 11.7ZM9.1 8.2c-.2.5-.5.9-.5 1.4 0 2.2 3.2 5.5 5.4 5.5.5 0 1-.2 1.4-.5l.5-.6-1.8-1-.7.7c-.8-.3-1.7-1.2-2-2l.6-.7-1-1.8-.7.5Z',
  },
  {
    label: 'Facebook',
    fill: 'M14.2 22v-9h3l.5-3.5h-3.5V7.2c0-1 .3-1.7 1.8-1.7H18V2.4c-.3 0-1.5-.2-2.7-.2-2.8 0-4.8 1.7-4.8 4.8v2.5H7.3V13h3.2v9z',
  },
  {
    label: 'Instagram',
    stroke: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm8 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1.5-5.5v.01',
  },
  {
    label: 'YouTube',
    fill: 'M22 8c-.2-2-1.3-2.9-3.2-3C16.8 4.7 14 4.7 12 4.7s-4.8 0-6.8.3C3.3 5.1 2.2 6 2 8c-.3 2.2-.3 5.8 0 8 .2 2 1.3 2.9 3.2 3 2 .3 4.8.3 6.8.3s4.8 0 6.8-.3c1.9-.1 3-1 3.2-3 .3-2.2.3-5.8 0-8ZM10 8.5l5.8 3.5-5.8 3.5z',
  },
  {
    label: 'LinkedIn',
    fill: 'M3 8h4v13H3zm2-6a2.25 2.25 0 1 0 0 4.5A2.25 2.25 0 0 0 5 2zm5 6h4v2c.7-1.3 2-2.2 3.7-2.2 3.9 0 4.3 2.5 4.3 5.4V21h-4v-7c0-1.7-.3-3-1.9-3-1.7 0-2.1 1.4-2.1 3v7h-4z',
  },
]

