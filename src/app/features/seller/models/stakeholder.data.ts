export type RegistrationCategoryId =
  | 'artisan'
  | 'weaver'
  | 'craftsman'
  | 'manufacturer'
  | 'wholesaler'
  | 'exporter'
  | 'shg'
  | 'other'

export type DirectoryCategoryId = 'artisan' | 'manufacturer' | 'wholesaler' | 'exporter'

export interface StakeholderCategoryConfig {
  id: RegistrationCategoryId
  label: string
  description: string
  businessLabel: string
  businessPlaceholder: string
  documents: { id: string; label: string; required: boolean; formats: string }[]
}

export const STAKEHOLDER_CATEGORIES: StakeholderCategoryConfig[] = [
  {
    id: 'artisan',
    label: 'Artisan',
    description: 'Handcrafted product creators',
    businessLabel: 'Studio / Craft Name (Optional)',
    businessPlaceholder: 'e.g. Raghurajpur Pattachitra Studio',
    documents: [
      { id: 'identity', label: 'Identity Verification (Aadhaar / Voter ID)', required: true, formats: 'PDF, JPG, PNG' },
      { id: 'artisan_id', label: 'Artisan Identity Card', required: false, formats: 'PDF, JPG, PNG' },
    ],
  },
  {
    id: 'weaver',
    label: 'Weaver',
    description: 'Handloom and textile producers',
    businessLabel: 'Loom / Weaving Unit Name (Optional)',
    businessPlaceholder: 'e.g. Bargarh Sambalpuri Looms',
    documents: [
      { id: 'identity', label: 'Identity Verification (Aadhaar / Voter ID)', required: true, formats: 'PDF, JPG, PNG' },
      { id: 'weaver_id', label: 'Weaver Identity Card', required: false, formats: 'PDF, JPG, PNG' },
    ],
  },
  {
    id: 'craftsman',
    label: 'Craftsman',
    description: 'Traditional and skilled craftspeople',
    businessLabel: 'Workshop / Craft Name (Optional)',
    businessPlaceholder: 'e.g. Cuttack Tarakasi Workshop',
    documents: [
      { id: 'identity', label: 'Identity Verification (Aadhaar / Voter ID)', required: true, formats: 'PDF, JPG, PNG' },
      { id: 'craft_cert', label: 'Craft / Skill Certificate', required: false, formats: 'PDF, JPG, PNG' },
    ],
  },
  {
    id: 'manufacturer',
    label: 'Manufacturer',
    description: 'Product manufacturing enterprises',
    businessLabel: 'Registered Enterprise Name',
    businessPlaceholder: 'e.g. Kalinga Heritage Crafts Pvt. Ltd.',
    documents: [
      { id: 'pan', label: 'Enterprise PAN Card', required: true, formats: 'PDF, JPG, PNG' },
      { id: 'gst', label: 'GST Registration Certificate (if applicable)', required: false, formats: 'PDF' },
      { id: 'udyam', label: 'Udyam / MSME Registration', required: false, formats: 'PDF' },
    ],
  },
  {
    id: 'wholesaler',
    label: 'Wholesaler',
    description: 'Bulk product distributors',
    businessLabel: 'Wholesale Business Name',
    businessPlaceholder: 'e.g. Odisha Handloom Distributors',
    documents: [
      { id: 'pan', label: 'Business PAN Card', required: true, formats: 'PDF, JPG, PNG' },
      { id: 'gst', label: 'GST Registration / Enrolment', required: true, formats: 'PDF' },
    ],
  },
  {
    id: 'exporter',
    label: 'Exporter',
    description: 'International trade businesses',
    businessLabel: 'Export House / Company Name',
    businessPlaceholder: 'e.g. Utkaal Global Exports',
    documents: [
      { id: 'pan', label: 'Company PAN Card', required: true, formats: 'PDF, JPG, PNG' },
      { id: 'gst', label: 'GST Registration Certificate', required: true, formats: 'PDF' },
      { id: 'iec', label: 'Importer-Exporter Code (IEC)', required: true, formats: 'PDF' },
    ],
  },
  {
    id: 'shg',
    label: 'SHG / Women Entrepreneur',
    description: 'Self-help groups and entrepreneurs',
    businessLabel: 'SHG / Group Name',
    businessPlaceholder: 'e.g. Maa Tarini Women SHG',
    documents: [
      { id: 'identity', label: 'Authorised Representative ID', required: true, formats: 'PDF, JPG, PNG' },
      { id: 'shg_cert', label: 'SHG Registration / Resolution', required: true, formats: 'PDF, JPG, PNG' },
    ],
  },
  {
    id: 'other',
    label: 'Other Stakeholder',
    description: 'Other eligible participants',
    businessLabel: 'Organisation / Entity Name',
    businessPlaceholder: 'Enter organisation or entity name',
    documents: [
      { id: 'identity', label: 'Authorised Representative ID', required: true, formats: 'PDF, JPG, PNG' },
      { id: 'entity_doc', label: 'Supporting Entity Document', required: false, formats: 'PDF, JPG, PNG' },
    ],
  },
]

export const ODISHA_DISTRICTS: string[] = [
  'Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Boudh',
  'Cuttack', 'Deogarh', 'Dhenkanal', 'Gajapati', 'Ganjam', 'Jagatsinghpur',
  'Jajpur', 'Jharsuguda', 'Kalahandi', 'Kandhamal', 'Kendrapara', 'Kendujhar',
  'Khordha', 'Koraput', 'Malkangiri', 'Mayurbhanj', 'Nabarangpur', 'Nayagarh',
  'Nuapada', 'Puri', 'Rayagada', 'Sambalpur', 'Subarnapur', 'Sundargarh',
]

export const ODOP_PRODUCT_CATEGORIES: string[] = [
  'Sambalpuri Handloom & Textiles',
  'Pattachitra & Traditional Painting',
  'Silver Filigree (Tarakasi)',
  'Terracotta & Pottery',
  'Dhokra Brass & Bell Metal',
  'Bamboo & Cane Craft',
  'Stone Carving',
  'Wooden Handicrafts',
  'Tribal Jewellery & Appliqué',
]

export interface DirectoryProfile {
  id: string
  category: DirectoryCategoryId
  name: string
  businessName: string
  district: string
  productCategory: string
  status: 'Verified' | 'Registered'
  image: string
  description: string
  productsLabel: string
  products: string[]
  certifications: string[]
  allowDirectContact: boolean
}

export const DIRECTORY_PROFILES: DirectoryProfile[] = [
  {
    id: 'art-01',
    category: 'artisan',
    name: 'Subash Chandra Meher',
    businessName: 'Meher Bandha Handloom',
    district: 'Bargarh',
    productCategory: 'Sambalpuri Handloom & Textiles',
    status: 'Verified',
    image: '/images/artisan-stage-weaving.jpg',
    description: 'Third-generation Sambalpuri Ikat weaver specialising in natural-dyed cotton and tussar weaves.',
    productsLabel: 'Products Crafted',
    products: ['Sambalpuri Ikat Sarees', 'Handwoven Stoles', 'Ikat Yardage'],
    certifications: ['Handloom Mark', 'GI Authorised User'],
    allowDirectContact: true,
  },
  {
    id: 'art-02',
    category: 'artisan',
    name: 'Laxmipriya Swain',
    businessName: 'Raghurajpur Heritage Arts',
    district: 'Puri',
    productCategory: 'Pattachitra & Traditional Painting',
    status: 'Verified',
    image: '/images/pattachitra.webp',
    description: 'Traditional Pattachitra and palm-leaf etching artist preserving classical Odisha motifs.',
    productsLabel: 'Products Crafted',
    products: ['Pattachitra Scrolls', 'Tussar Wall Hangings', 'Palm-leaf Etchings'],
    certifications: ['Artisan Identity Card'],
    allowDirectContact: false,
  },
  {
    id: 'mfg-01',
    category: 'manufacturer',
    name: 'Kalinga Craft Enterprises',
    businessName: 'Kalinga Craft Enterprises Pvt. Ltd.',
    district: 'Cuttack',
    productCategory: 'Silver Filigree (Tarakasi)',
    status: 'Verified',
    image: '/images/seller-hero-artisans.jpg',
    description: 'Certified silver filigree manufacturing unit working with 45+ master Tarakasi artisans.',
    productsLabel: 'Products Manufactured',
    products: ['Silver Filigree Jewellery', 'Ceremonial Silverware', 'Corporate Gifts'],
    certifications: ['BIS Hallmark', 'Udyam Registered'],
    allowDirectContact: true,
  },
  {
    id: 'whl-01',
    category: 'wholesaler',
    name: 'Utkal Handloom Collective',
    businessName: 'Utkal Handloom & Craft Distributors',
    district: 'Khordha',
    productCategory: 'Terracotta & Pottery',
    status: 'Registered',
    image: '/images/terracotta.webp',
    description: 'State-wide wholesale distributor connecting rural terracotta and bamboo clusters with retail buyers.',
    productsLabel: 'Products Supplied',
    products: ['Painted Terracotta Pots', 'Bamboo Baskets', 'Home Decor'],
    certifications: ['ODOP Registered Wholesaler'],
    allowDirectContact: true,
  },
  {
    id: 'exp-01',
    category: 'exporter',
    name: 'Odisha Heritage Exports',
    businessName: 'Odisha Heritage Global Exports',
    district: 'Sambalpur',
    productCategory: 'Dhokra Brass & Bell Metal',
    status: 'Verified',
    image: '/images/artisan-stage-creation.jpg',
    description: 'Export house curating GI-tagged Odisha handicrafts and handlooms for international markets.',
    productsLabel: 'Products Exported',
    products: ['Dhokra Brass Sculptures', 'Sambalpuri Textiles', 'Stone Carvings'],
    certifications: ['IEC Certified', 'EPCH Member'],
    allowDirectContact: false,
  },
]
