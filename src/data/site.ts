/* ============================================================================
   EDIT THIS FILE to change business details anywhere on the site.
   Every page reads from here — nothing is hard-coded in the markup.
   ============================================================================ */

export const site = {
  name: 'Boyles Flooring and Doors',
  tagline: 'Hardwood, Laminate, Vinyl & Carpet — Santa Clarita',
  description:
    'Premium hardwood, laminate, luxury vinyl, carpet, tile and doors in Santa Clarita, CA. Expert guidance from selection through to measurement.',

  phone: '(661) 284-1200',
  phoneHref: 'tel:+16612841200',
  // Text-message only — this line does not take voice calls.
  textPhone: '(747) 264-6414',
  textPhoneHref: 'sms:+17472646414',

  email: 'sales@boyles-flooring.com',
  emailHref: 'mailto:sales@boyles-flooring.com',

  address: {
    street: '21515 Soledad Canyon Road, Suite #113',
    city: 'Santa Clarita',
    state: 'CA',
    zip: '91350',
    get full() {
      return `${this.street}, ${this.city}, ${this.state} ${this.zip}`;
    },
  },

  // Google Maps links — built from the address so they never fall out of sync.
  get mapsLink() {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${site.name}, ${site.address.full}`
    )}`;
  },
  get mapsEmbed() {
    return `https://maps.google.com/maps?q=${encodeURIComponent(
      site.address.full
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  },

  hours: [
    { days: 'Monday – Friday', time: '8:30 am – 6:00 pm' },
    { days: 'Saturday', time: '9:00 am – 5:00 pm' },
    { days: 'Sunday', time: 'Closed' },
  ],

  /* Not shown on any page since 2026-12-07, when the service-area section was
     taken off the Contact page. It still feeds `areaServed` in the
     LocalBusiness structured data in BaseLayout.astro, which is how search
     engines learn which towns the showroom covers — so keep it accurate even
     though no visitor reads it. */
  serviceArea: [
    'Santa Clarita', 'Valencia', 'Saugus', 'Newhall', 'Canyon Country',
    'Stevenson Ranch', 'Castaic', 'Acton', 'Agua Dulce', 'San Fernando Valley',
  ],

  social: {
    instagram: { handle: '@boylesflooringscv', url: 'https://www.instagram.com/boylesflooringscv/' },
    tiktok: { handle: '@boyles.flooring', url: 'https://www.tiktok.com/@boyles.flooring' },
  },

  /* --------------------------------------------------------------------------
     CONTACT FORM — live since 2026-12-03.
     Submissions are relayed by Web3Forms to sales@boyles-flooring.com. The
     account is registered to that same address; the form is named "Boyles
     Flooring website contact form" in their dashboard.

     This key is PUBLIC BY DESIGN — it ships in the page HTML, exactly as
     Web3Forms intends. It grants nothing except the right to send a message to
     that inbox, so it is safe in a public repo. If the inbox ever starts
     collecting spam, add a captcha in the Web3Forms dashboard rather than
     hiding the key.

     Free tier is 250 submissions a month. If the form ever stops delivering,
     check that limit first.

     Setting this back to 'YOUR_ACCESS_KEY_HERE' disables the form and shows a
     notice, rather than letting it silently swallow enquiries.
     -------------------------------------------------------------------------- */
  web3formsKey: '19942cbb-5a72-4c6a-8aac-d12347fe36a0',
} as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Contact', href: '/contact' },
] as const;
