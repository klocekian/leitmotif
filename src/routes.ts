export const ROUTES = {
  home: '/',
  contacts: '/contacts',
  contactImport: '/contacts/import',
  contactDetail: '/contacts/:id',
  deals: '/deals',
  dealCreate: '/deals/new',
  dealDetail: '/deals/:id',
  companies: '/companies',
  settings: '/settings',
  designSystem: '/design-system',
} as const;

export const SURFACES = {
  contacts: 'Contacts',
  contactDetail: 'Contact Detail',
  deals: 'Deals',
  dealDetail: 'Deal Detail',
  companies: 'Companies',
  settings: 'Settings',
} as const;

export type RouteKey = keyof typeof ROUTES;
