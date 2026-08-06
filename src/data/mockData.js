// Mock/demo data for the Kapuli dashboard. Ported from the original monolithic
// index.html (in-memory JS globals `tenant`, `brands`, `activeBrand`) into a
// plain module that seeds React state. Trimmed to a representative subset of
// records (fewer trips/departures/travelers) while preserving every field
// shape used by the UI.

export const PAGE_META = {
  team: { crumb: 'Team & Access' },
  payments: { crumb: 'Payments' },
  notifications: { crumb: 'Notifications' },
  security: { crumb: 'Security' },
  guestcredits: { crumb: 'Guest Credits' },
  guests: { crumb: 'Guests' },
  profile: { crumb: 'Profile' },
  tripdefaults: { crumb: 'Trip Defaults' },
  bookingrules: { crumb: 'Booking Rules' },
  cancellation: { crumb: 'Cancellation & Credits' },
  bookings: { crumb: 'Bookings' },
  transactions: { crumb: 'Transactions' },
  trips: { crumb: 'Trips' },
  rooms: { crumb: 'Rooms' },
  emailtemplates: { crumb: 'Email Templates' },
  reqlibrary: { crumb: 'Requirements Library' },
  tripreq: { crumb: 'Trip Requirements' },
  compliance: { crumb: 'Compliance Dashboard' },
};

export const INPUT_TYPES = [
  { value: 'file', label: 'File upload' },
  { value: 'text-short', label: 'Short text' },
  { value: 'text-long', label: 'Long text' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'date', label: 'Date' },
];

export const DUE_DATE_OPTIONS = [
  { value: '10', label: '10 days before departure' },
  { value: '30', label: '30 days before departure' },
  { value: '60', label: '60 days before departure' },
  { value: '90', label: '90 days before departure' },
];

export function inputTypeLabel(v) {
  return INPUT_TYPES.find((t) => t.value === v)?.label || v;
}
export function initials(name) {
  return name.split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase();
}

export function makeInitialTenant() {
  return {
    loginMethod: 'google',
    redemptionScope: 'full-pool',
    expiryReminderDays: 30,
    members: [
      { name: 'Daniel Alvarez', email: 'daniel@detourstravel.com', lastLogin: 'Today, 9:12 AM', status: 'active', isOwner: true, isSelf: true },
      { name: 'Priya Fernando', email: 'priya@detourstravel.com', lastLogin: 'Yesterday, 4:47 PM', status: 'active', isOwner: false, isSelf: false },
      { name: 'Marcus Lee', email: 'marcus@detourstravel.com', lastLogin: '3 days ago', status: 'deactivated', isOwner: false, isSelf: false },
      { name: 'Sana Ibrahim', email: 'sana@detourstravel.com', lastLogin: '—', status: 'pending', isOwner: false, isSelf: false, sentDaysAgo: 2 },
    ],
    notifications: [
      { label: 'New booking received', recipients: ['admin@detourstravel.com'] },
      { label: 'Booking cancelled', recipients: ['admin@detourstravel.com'] },
      { label: 'Payment failed (balance charge)', recipients: ['admin@detourstravel.com'] },
      { label: 'Waitlist spot notification sent', recipients: ['admin@detourstravel.com'] },
      { label: 'New support case submitted', recipients: ['admin@detourstravel.com'] },
      { label: 'Departure flagged as At Risk', recipients: ['admin@detourstravel.com'] },
    ],
    guests: [
      {
        travelerId: 'tr1', name: 'Alice Nguyen', email: 'alice.nguyen@example.com', isPrimary: true,
        bookings: [{ ref: 'BK-2041', brand: 'detours' }, { ref: 'BK-1987', brand: 'detours' }],
        credits: [
          { id: 'cr1', type: 'loyalty', amount: 100, remaining: 100, issuedDate: '12 Jan 2026', expiry: null, status: 'available', earnedBrand: 'detours' },
          { id: 'cr2', type: 'loyalty', amount: 100, remaining: 0, issuedDate: '03 Aug 2025', expiry: null, status: 'redeemed', earnedBrand: 'detours' },
        ],
      },
      {
        travelerId: 'tr3', name: 'Carla Silva', email: 'carla.silva@example.com', isPrimary: true,
        bookings: [{ ref: 'BK-2042', brand: 'detours' }],
        credits: [
          { id: 'cr3', type: 'milestone', amount: 500, remaining: 300, issuedDate: '02 Feb 2026', expiry: null, status: 'partially-redeemed', earnedBrand: 'detours' },
        ],
      },
      {
        travelerId: 'tr4', name: 'David Kim', email: 'david.kim@example.com', isPrimary: true,
        bookings: [{ ref: 'BK-2043', brand: 'detours' }],
        credits: [
          { id: 'cr4', type: 'referral', amount: 100, remaining: 100, issuedDate: '28 Nov 2025', expiry: null, status: 'available', earnedBrand: 'detours' },
        ],
      },
      {
        travelerId: 'tr6', name: 'Grace Owusu', email: 'grace.owusu@example.com', isPrimary: true,
        bookings: [{ ref: 'BK-3081', brand: 'mawari' }, { ref: 'BK-2044', brand: 'detours' }],
        credits: [
          { id: 'cr6', type: 'cancellation', amount: 500, remaining: 500, issuedDate: '05 Mar 2026', expiry: null, status: 'available', earnedBrand: 'mawari' },
          { id: 'cr9', type: 'loyalty', amount: 100, remaining: 100, issuedDate: '18 Sep 2025', expiry: null, status: 'available', earnedBrand: 'detours' },
        ],
      },
      {
        travelerId: 'tr7', name: 'Henry Cole', email: 'henry.cole@example.com', isPrimary: true,
        bookings: [{ ref: 'BK-3082', brand: 'mawari' }],
        credits: [],
      },
    ],
    bookings: {
      'BK-2041': {
        brand: 'detours', tripCode: 'PATA-MAR27-1', tripName: 'Patagonia Trek', departureDate: '14 Mar 2027', returnDate: '28 Mar 2027',
        departureCity: 'Miami, FL', endCity: 'El Calafate, Argentina', statusOverride: null,
        travelers: [
          { name: 'Alice Nguyen', isPrimary: true, transactions: [
            { id: 't1', type: 'base-cost', amount: 2400, date: '02 Nov 2025' },
            { id: 't2', type: 'payment-cc', amount: 500, date: '02 Nov 2025', note: 'Deposit — Step 3 registration' },
            { id: 't3', type: 'payment-cc', amount: 1450, date: '18 Dec 2025', note: 'Balance payment' },
          ] },
          { name: 'Ben Nguyen', isPrimary: false, transactions: [
            { id: 't5', type: 'base-cost', amount: 2400, date: '02 Nov 2025' },
            { id: 't6', type: 'payment-cc', amount: 500, date: '02 Nov 2025', note: 'Deposit — Step 3 registration' },
            { id: 't7', type: 'payment-cc', amount: 1450, date: '18 Dec 2025', note: 'Balance payment' },
          ] },
        ],
      },
      'BK-2042': {
        brand: 'detours', tripCode: 'PATA-MAR27-1', tripName: 'Patagonia Trek', departureDate: '14 Mar 2027', returnDate: '28 Mar 2027',
        departureCity: 'Miami, FL', endCity: 'El Calafate, Argentina', statusOverride: null,
        travelers: [
          { name: 'Carla Silva', isPrimary: true, transactions: [
            { id: 't8', type: 'base-cost', amount: 2400, date: '10 Oct 2025' },
            { id: 't9', type: 'payment-cc', amount: 500, date: '10 Oct 2025', note: 'Deposit — Step 3 registration' },
            { id: 't10', type: 'payment-cc', amount: 1000, date: '22 Nov 2025', note: 'Balance payment' },
          ] },
        ],
      },
      'BK-3081': {
        brand: 'mawari', tripCode: 'KILI-FEB27-1', tripName: 'Kilimanjaro Summit', departureDate: '10 Feb 2027', returnDate: '20 Feb 2027',
        departureCity: 'New York, NY', endCity: 'Kilimanjaro Intl, Tanzania', statusOverride: null,
        travelers: [
          { name: 'Grace Owusu', isPrimary: true, transactions: [
            { id: 't18', type: 'base-cost', amount: 2000, date: '01 Feb 2026' },
            { id: 't19', type: 'payment-cc', amount: 500, date: '01 Feb 2026', note: 'Deposit — Step 3 registration' },
            { id: 't20', type: 'payment-cc', amount: 700, date: '15 Feb 2026', note: 'Balance payment' },
          ] },
        ],
      },
    },
  };
}

function makeBrand({ label, short, color, currency = 'USD' }) {
  return {
    label, short, color,
    profile: { name: label, url: `${label.toLowerCase().replace(/\s/g, '')}.com`, adminEmail: `admin@${short.toLowerCase()}.com`, supportEmail: '', phone: '+1 415 555 0132', currency, dateFormat: 'MM/DD/YYYY', timezone: 'America/Los_Angeles', tcUrl: `https://${label.toLowerCase().replace(/\s/g, '')}.com/terms` },
    trip: { balanceDeadline: 90, depositWindow: 7, reminder1: 90, reminder2: 30, reminder3: 10, warnThreshold: 90 },
    booking: { unpaidCancel: 7, leadTime: 0, maxGuests: 2, depositRequired: true, depositAmount: 500, waitlistDefault: false, waitlistExpiry: 48 },
    stripeConnected: true,
    achEnabled: false,
    offlineMethods: {
      cheque: { enabled: true, payee: `${label} Inc.`, street: '15388 24th Ave, Unit 202', city: 'Surrey', region: 'BC', postal: 'V4A 2J2', country: 'Canada' },
      wire: { enabled: false, contact: '' },
      etransfer: { enabled: true, email: `travel@${short.toLowerCase()}.com`, disclosure: 'Amounts received in a currency other than USD are converted using the rate published at xe.com on the day the payment is recorded.' },
    },
    unmatchedPayments: [
      { stripeRef: 'pi_3P8x2K...unmatched', amount: 500, date: '22 Jul 2026', guestGuess: 'jsmith@example.com (metadata missing booking ref)' },
    ],
    rooms: [
      { id: 'pr1', name: 'Room 101', type: 'single', capacity: 1, basePrice: 2400 },
      { id: 'pr2', name: 'Room 102', type: 'twin', capacity: 2, basePrice: 2400 },
      { id: 'pr3', name: 'Cabin 4', type: 'double', capacity: 2, basePrice: 2600 },
    ],
    roomInventories: [
      { id: 'ri1', tripId: 't1', departureId: 'd1', status: 'published' },
    ],
    cancellation: [
      { id: 'c1', timing: '180+ days (6+ months)', deposit: 100, depositLabel: 'converted to credit', balance: 'Fully refunded', creditIssued: true, enabled: true },
      { id: 'c2', timing: '120–179 days (4–6 months)', deposit: 50, depositLabel: 'converted to credit · rest forfeited', balance: 'Fully refunded', creditIssued: true, enabled: true },
      { id: 'c3', timing: '90–119 days (3–4 months)', deposit: 100, depositLabel: 'forfeited · no credit issued', balance: 'Fully refunded', creditIssued: false, enabled: true },
      { id: 'c4', timing: '0–89 days (under 3 months)', deposit: 100, depositLabel: 'forfeited, non-refundable · no credit issued', balance: 'Non-refundable', creditIssued: false, enabled: true },
    ],
    loyalty: [
      { id: 'l1', type: 'Standard loyalty credit', amount: 100, notes: 'Per completed trip', expiry: 'None', enabled: true },
      { id: 'l2', type: 'Milestone — 5th trip', amount: 500, notes: 'Replaces standard credit', expiry: 'None', enabled: true },
      { id: 'l4', type: 'Referral credit', amount: 100, notes: 'Issued to the referring guest', expiry: 'None', enabled: true },
    ],
    achDiscount: { amount: 50, enabled: true },
    requirements: [
      { id: 'r1', name: 'Passport Details', description: 'Upload a clear copy of your passport photo page.', inputType: 'file', options: [], requiredForAll: true, dueDate: '90', reviewRequired: true, active: true },
      { id: 'r2', name: 'Travel Insurance', description: 'Upload proof of travel insurance.', inputType: 'file', options: [], requiredForAll: true, dueDate: '60', reviewRequired: true, active: true },
      { id: 'r3', name: 'Wetsuit Size', description: 'Select your wetsuit size.', inputType: 'dropdown', options: ['XS', 'S', 'M', 'L', 'XL'], requiredForAll: true, dueDate: '30', reviewRequired: false, active: true },
      { id: 'r5', name: 'Dietary Requirements', description: 'Any allergies or dietary restrictions?', inputType: 'text-long', options: [], requiredForAll: true, dueDate: '30', reviewRequired: false, active: true },
      { id: 'r6', name: 'Physical Requirements Acknowledgement', description: 'I understand the physical requirements of this trip.', inputType: 'checkbox', options: [], requiredForAll: true, dueDate: '10', reviewRequired: false, active: true },
    ],
    trips: [
      {
        id: 't1', name: 'Patagonia Trek', tripType: 'standard', publishStatus: 'published',
        shortDescription: 'Trek through glaciers, granite spires, and windswept steppe on an 11-day journey through Argentine and Chilean Patagonia.',
        duration: 11, destinations: ['Argentina', 'Chile'], basePrice: 2400, tags: ['Trekking', 'Signature'],
        tripRequirements: ['r1', 'r2', 'r5', 'r6'],
        departures: [
          { id: 'd1', name: '14 Mar 2027', returnDate: '28 Mar 2027', price: 2400, depositAmount: 500, minParticipants: 8, maxParticipants: 16, status: 'open', waitlistEnabled: true,
            travelers: [
              { id: 'tr1', firstName: 'Alice', lastName: 'Nguyen', bookingRef: 'BK-2041', isPrimary: true, reqs: { r1: { status: 'approved' }, r2: { status: 'submitted' }, r5: { status: 'approved' }, r6: { status: 'approved' } } },
              { id: 'tr2', firstName: 'Ben', lastName: 'Nguyen', bookingRef: 'BK-2041', isPrimary: false, reqs: { r1: { status: 'approved' }, r2: { status: 'approved' }, r5: { status: 'not-started' }, r6: { status: 'approved' } } },
              { id: 'tr3', firstName: 'Carla', lastName: 'Silva', bookingRef: 'BK-2042', isPrimary: true, reqs: { r1: { status: 'approved' }, r2: { status: 'approved' }, r5: { status: 'approved' }, r6: { status: 'approved' } } },
            ],
            reminderHistory: [{ date: '12 Dec 2026', trigger: '90 days before departure', recipients: 3, outstanding: 'Passport Details, Travel Insurance, Dietary Requirements' }],
          },
          { id: 'd2', name: '22 Jun 2027', returnDate: '06 Jul 2027', price: 2400, depositAmount: 500, minParticipants: 8, maxParticipants: 16, status: 'open', waitlistEnabled: false, travelers: [], reminderHistory: [] },
        ],
      },
      {
        id: 't2', name: 'Costa Rica Surf & Yoga', tripType: 'standard', publishStatus: 'published',
        shortDescription: 'A week of surf lessons, sunrise yoga, and rainforest canopy tours on the Pacific coast.',
        duration: 7, destinations: ['Costa Rica'], basePrice: 1200, tags: ['Wellness', 'Beginner-friendly'],
        tripRequirements: ['r1', 'r2', 'r3', 'r5', 'r6'],
        departures: [
          { id: 'd6', name: '05 Sep 2027', returnDate: '12 Sep 2027', price: 1200, depositAmount: 500, minParticipants: 6, maxParticipants: 14, status: 'draft', waitlistEnabled: false, travelers: [], reminderHistory: [] },
        ],
      },
    ],
  };
}

export function makeInitialBrands() {
  return {
    detours: makeBrand({ label: 'Detours Travel', short: 'D', color: '#FF6A1A' }),
    mawari: makeBrand({ label: 'Mawari Travel', short: 'M', color: '#3B7F7A' }),
  };
}

export const ADMIN_TENANTS = [
  { id: 'ten1', operator: 'Detours Travel', brands: 'Detours Travel, Mawari Travel', tier: 'Enterprise', ownerEmail: 'daniel@detourstravel.com' },
  { id: 'ten2', operator: 'Wanderlust Adventures', brands: 'Wanderlust Trips', tier: 'Boutique', ownerEmail: 'owner@wanderlust.example.com' },
];

export const ADMIN_ACCOUNTS = [
  { name: 'Kapuli Admin', email: 'admin@kapuli.com', auth: 'Google SSO', access: 'Full' },
];
