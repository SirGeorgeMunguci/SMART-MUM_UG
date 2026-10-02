export type NavItem = { label: string; to: string }
export const mainNav: NavItem[] = [
  { label: "Getting Pregnant", to: "/" },
  { label: "Pregnancy", to: "/pregnancy" },
  { label: "Baby Center", to: "/baby-center" },
  { label: "Baby Names", to: "/baby-names" },
  { label: "Health", to: "/health" },
  { label: "Family", to: "/family" },
  { label: "Baby Product", to: "/baby-products" },
  { label: "Daddy's Wallet", to: "/daddys-wallet" },
]

export const moreNav: NavItem[] = [
  { label: "Hospitals", to: "/hospital-mapping" },
  { label: "Transport", to: "/transport" },
  { label: "BabyTrack", to: "/babytrack" },
  { label: "Parent Toolkit", to: "/parent-toolkit" },
  { label: "Seller", to: "/seller" },
  { label: "About", to: "/about" },
]

export const pexelsQueries = {
  gettingPregnant: "pregnant African woman silhouette portrait",
  pregnancy: "pregnant African woman belly",
  babyNames: "newborn African baby",
  babyCenter: "African toddler laughing",
  health: "pediatrician examining baby",
  family: "African family portrait happy",
  wallet: "African father with baby",
  products: "baby wearing beanie",
  hospitals: "nurses in hospital Africa",
  transport: "ambulance Africa",
  about: "African mother laptop working",
} as const
