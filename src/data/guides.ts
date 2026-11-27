export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  source?: { label: string; url: string };
  relatedLinks?: { label: string; href: string }[];
}

export const guides: Guide[] = [
  {
    slug: 'gold-purity-and-bis-hallmarking',
    title: 'Gold Purity: 22K, 18K and BIS Hallmarking',
    description: 'Understand karat and fineness markings, the BIS hallmark and how to check a HUID before buying gold jewellery in India.',
    intro: 'Gold purity describes how much of an item’s metal is gold. Use the purity mark and the bill to compare pieces, and ask the jeweller to explain any mark you cannot identify.',
    sections: [
      {
        heading: 'What 22K and 18K mean',
        paragraphs: [
          'Karat expresses gold content out of 24 parts. A 22K item contains a higher proportion of gold than an 18K item; the remaining alloy metals can affect colour and physical properties. The right choice depends on the design, intended wear and the jeweller’s stated specifications.',
          'BIS lists 22K gold as 916 fineness and 18K as 750 fineness. These numbers express parts per thousand. Confirm the purity for the individual piece instead of relying on a category label or product photo.',
        ],
      },
      {
        heading: 'Read the hallmark and bill together',
        paragraphs: [
          'BIS describes the current hallmark for covered gold articles as the BIS logo, purity in carat and fineness, and a six-character HUID. Check that the bill identifies the article and states its net precious-metal weight, purity and hallmarking charge.',
          'Use the BIS Care app’s Verify HUID feature to check a HUID. If a piece has stones or other components, ask how the quoted weight is divided between precious metal and non-metal parts.',
        ],
      },
      {
        heading: 'Questions to ask before you buy',
        paragraphs: ['A clear conversation makes it easier to compare similar designs. Ask the seller to show the marks and explain the invoice before payment.'],
        bullets: [
          'What purity and fineness are marked on this specific item?',
          'Can I verify its HUID, and what will the invoice show?',
          'What are the net metal weight, stone details and separate charges?',
        ],
      },
    ],
    source: {
      label: 'Bureau of Indian Standards: Hallmarking FAQs',
      url: 'https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/hallmarking-faq/?lang=en',
    },
  },
  {
    slug: 'jewellery-pricing-and-making-charges',
    title: 'How to Compare Jewellery Prices and Making Charges',
    description: 'A practical checklist for understanding the metal value, net weight, stone details and separate charges in a jewellery quote.',
    intro: 'A jewellery quote can include several components. Ask for an itemised explanation so you can compare like for like instead of comparing only the final total.',
    sections: [
      {
        heading: 'Ask for the calculation behind the total',
        paragraphs: [
          'Ask the jeweller to identify the metal purity, net metal weight and rate used for the quote. If the design includes stones or other materials, ask how those are weighed and priced separately.',
          'Making charges may be shown as a fixed amount or calculated another way. Request the method and amount in writing, along with any other applicable charges and taxes in the final bill. Rates and charges can change, so use a dated quote for comparison.',
        ],
      },
      {
        heading: 'Compare equivalent pieces',
        paragraphs: ['Two items can look similar in a photo but differ in purity, weight, construction and stone details. Compare each of these before deciding.'],
        bullets: [
          'Purity and fineness of the precious metal',
          'Net metal weight, excluding stones and non-metal parts',
          'Stone type, weight and whether stones are included in the quoted total',
          'Making charges, hallmarking charges and taxes shown on the invoice',
          'Written terms for resizing, exchange, repair or return, if offered',
        ],
      },
      {
        heading: 'Keep the invoice and product details',
        paragraphs: [
          'Before purchase, check that the invoice describes the article and matches the agreed specifications. BIS notes that bills for hallmarked precious-metal articles should include the description, net precious-metal weight, purity and hallmarking charges.',
          'This guide does not quote live gold rates or make-charge percentages. Ask the seller for the current itemised quote for the piece you are considering.',
        ],
      },
    ],
    source: {
      label: 'Bureau of Indian Standards: Common consumer FAQs',
      url: 'https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/common-consumer-faq/?lang=en',
    },
  },
  {
    slug: 'bridal-jewellery-buying-guide',
    title: 'A Practical Bridal Jewellery Buying Guide',
    description: 'Plan a bridal jewellery selection around outfits, ceremonies, comfort and a clear budget, with questions to ask before ordering.',
    intro: 'Bridal jewellery is often chosen across several outfits and events. A simple plan helps you balance the overall look with comfort, timing and the details you want documented.',
    sections: [
      {
        heading: 'Start with the events and outfits',
        paragraphs: [
          'List the ceremonies and the outfits you expect to wear. Note necklines, sleeve details, colours and how much time each piece will be worn. This can help you decide whether one statement set or several lighter combinations suit your plans.',
          'Bring fabric swatches or outfit photographs when trying designs. Check the scale of the necklace, earring length and the placement of headpieces with the actual styling you expect to use.',
        ],
      },
      {
        heading: 'Plan comfort and fit',
        paragraphs: ['Try the pieces together and move in them for a few minutes. Check closures, weight distribution, earring support and whether anything catches on clothing or hair.'],
        bullets: [
          'Confirm ring, bangle and chain sizes before an order is final.',
          'Ask about adjustment options and the time required for them.',
          'Check how each item is stored and transported between events.',
        ],
      },
      {
        heading: 'Confirm specifications and timing',
        paragraphs: [
          'Ask for a written quote and a clear list of materials, purity, weights, stones, charges and delivery or collection timing. Confirm the seller’s exchange, alteration and return terms rather than assuming they are standard.',
          'Explore the current bridal collection and contact the team with your event date and design questions.',
        ],
      },
    ],
    relatedLinks: [{ label: 'Explore bridal jewellery', href: '/bridal' }],
  },
  {
    slug: 'choosing-jewellery-for-occasions',
    title: 'How to Choose Jewellery for Different Occasions',
    description: 'A useful framework for selecting jewellery for everyday wear, work, celebrations and formal events.',
    intro: 'The most useful piece is one that suits the occasion and feels comfortable to wear. Start with the setting, outfit and expected wear time, then choose a scale and style that feel like you.',
    sections: [
      {
        heading: 'Everyday and work settings',
        paragraphs: [
          'For frequent wear, consider how a piece sits, closes and moves with you. Smooth profiles and secure closures may be easier to wear through a full day, while delicate pieces may need more careful handling.',
          'Browse rings, earrings, chains and bracelets in the jewellery collection and ask about materials, care and fit for a specific design.',
        ],
      },
      {
        heading: 'Celebrations and formal events',
        paragraphs: ['Let the outfit and event guide the scale. If clothing already has detailed embroidery or embellishment, a simpler piece can balance the look; a clean outfit can make room for a more prominent design.'],
      },
      {
        heading: 'Build a versatile selection',
        paragraphs: ['Think about which pieces you already own and what would combine with them. Before buying, try the new piece with the intended outfit and check its weight, fastening and comfort.'],
      },
    ],
    relatedLinks: [{ label: 'Browse jewellery', href: '/shop' }],
  },
  {
    slug: 'jewellery-gifting-guide',
    title: 'A Jewellery Gifting Guide',
    description: 'Choose a jewellery gift with the recipient’s style, fit, material preferences and seller terms in mind.',
    intro: 'A thoughtful jewellery gift reflects the recipient’s own taste. A few practical checks can make the choice more personal and reduce surprises after purchase.',
    sections: [
      {
        heading: 'Use their style as your starting point',
        paragraphs: ['Notice the pieces they wear often: minimal or ornate, warm or cool tones, earrings or chains, and whether they prefer one statement item or subtle layering. When possible, ask a trusted person rather than guessing at a size or material preference.'],
      },
      {
        heading: 'Check fit and materials',
        paragraphs: ['Rings, bangles and some chains may depend on size or length. Check whether the recipient has a known preference or whether the seller can advise on sizing before you buy. Ask about metal purity and stone details for the specific item.'],
      },
      {
        heading: 'Confirm the practical details',
        paragraphs: ['Ask the seller for the current price, a written description and the return, exchange or resizing terms. If you are shopping close to a special date, confirm collection or delivery timing directly.'],
        bullets: [
          'Is the item packaged for gifting?',
          'Can the recipient exchange or resize it, and within what conditions?',
          'Will the invoice and product details be provided with the gift?',
        ],
      },
    ],
  },
  {
    slug: 'jewellery-care-and-storage',
    title: 'Jewellery Care and Storage',
    description: 'Simple habits for storing jewellery carefully and knowing when to ask a jeweller about cleaning or repair.',
    intro: 'Care depends on the metal, stones and construction of each piece. Follow the care instructions provided with the item, and ask the seller before using a cleaning method if its materials are uncertain.',
    sections: [
      {
        heading: 'Store pieces separately',
        paragraphs: ['Keep jewellery in a clean, dry place and separate items to reduce tangling and surface contact. Use a pouch or a lined compartment for pieces that could scratch or snag one another.'],
      },
      {
        heading: 'Handle delicate pieces with care',
        paragraphs: ['Put jewellery on after grooming products and remove it before activities that could pull, bend or expose it to chemicals. Avoid assuming a cleaning solution is suitable for every metal, finish or stone.'],
      },
      {
        heading: 'Ask before cleaning or repairing',
        paragraphs: ['If a stone is loose, a clasp is damaged or a piece has a special finish, stop wearing it and ask a qualified jeweller about inspection. Keep invoices and product specifications so the material and construction can be identified.'],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
