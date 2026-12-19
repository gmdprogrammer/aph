export interface ReviewItem {
  id: string;
  author: string;
  date: string;
  location?: string;
  rating: 5;
  text: string;
  tag?: string;
  excerptOnly?: boolean;
}

// All 9 verified Google reviews extracted from activeph.co.uk/testimonials & homepage
// Note: Homepage misspells "Steve Dennis" as "Steve Dennisope" — corrected here.
export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Steve Dennis',
    date: '26/09/2026',
    location: 'Putney, SW15',
    rating: 5,
    tag: 'Boiler Service',
    text: 'Great service all round. Dan was fantastic during the boiler service visit — efficient, polite, and clearly explained everything, including important details about gas safety certificates. Stacey kept me well informed before and after the appointment, making the whole process easy.',
  },
  {
    id: 'r2',
    author: 'Clive Penfold',
    date: '14/08/2026',
    location: 'Aldershot, GU12',
    rating: 5,
    tag: 'Boiler Replacement',
    text: "Undoubtedly the best plumbing service we've ever had. We’ve just had our boiler changed and some pipework done too, and it was very quick; the piping looks super neat! The engineer explained everything in detail, making it feel very customer-oriented.",
  },
  {
    id: 'r3',
    author: 'Neha Nataraj',
    date: '08/09/2026',
    location: 'Worcester Park',
    rating: 5,
    tag: 'Prompt Call Out',
    text: 'Professional, reasonably priced, and prompt responses to call out.',
  },
  {
    id: 'r4',
    author: 'Sabine Corcoran',
    date: '27/11/2026',
    location: 'Google Verified',
    rating: 5,
    tag: 'Leak Repair',
    text: 'I contacted Active plumbing and heating for help with a leaky kitchen pipe…',
    excerptOnly: true,
  },
  {
    id: 'r5',
    author: 'Alastair Shaw',
    date: '03/10/2026',
    location: 'Google Verified',
    rating: 5,
    tag: 'Service Quality',
    text: 'Nice to receive quality service in these times. Staff are efficient and responsive…',
    excerptOnly: true,
  },
  {
    id: 'r6',
    author: 'Elizabeth Pedley',
    date: '02/10/2026',
    location: 'Google Verified',
    rating: 5,
    tag: 'Fast Repair',
    text: 'Excellent response and very quick to rectify my repair.',
  },
  {
    id: 'r7',
    author: 'Lucy Gilbert',
    date: '18/08/2026',
    location: 'Google Verified',
    rating: 5,
    tag: 'Enquiry Support',
    text: 'My enquiry was dealt with quickly and efficiently by a friendly team…',
    excerptOnly: true,
  },
  {
    id: 'r8',
    author: 'Linda Penfold',
    date: '14/08/2026',
    location: 'Google Verified',
    rating: 5,
    tag: 'New Boiler',
    text: 'We’re really happy with our new boiler. Booking was quick and simple…',
    excerptOnly: true,
  },
  {
    id: 'r9',
    author: 'Elizabeth Kinch',
    date: '10/08/2026',
    location: 'Google Verified',
    rating: 5,
    tag: 'Same-Day Help',
    text: 'Managed to sort a plumber for the same day after an urgent issue…',
    excerptOnly: true,
  },
];
