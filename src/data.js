// RSVP replies open WhatsApp with this number (country code + number, no "+" or spaces).
export const RSVP_WHATSAPP = '917902906441'

// Memory photos (max 8). Drop files in public/images/aleena-ashwin/gallery/ and list them here, e.g.
// '/images/aleena-ashwin/gallery/1.jpg'. Empty slots show a soft placeholder frame.
export const GALLERY_PHOTOS = []
export const GALLERY_SLOTS = 8

// Direct photo upload (Cloudinary, free tier). Set these in a .env file / Vercel env vars:
//   VITE_CLOUDINARY_CLOUD=your_cloud_name
//   VITE_CLOUDINARY_PRESET=your_unsigned_upload_preset
// Uploaded photos are tagged with GALLERY_TAG and listed back on the page. Without the vars, the upload button is hidden.
export const CLOUDINARY_CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD || ''
export const CLOUDINARY_PRESET = import.meta.env.VITE_CLOUDINARY_PRESET || ''
export const GALLERY_TAG = 'aleena-ashwin-moments'

// Guest wishes are shared through api/wishes.js. These optional fixed ones fill any of the 5 places left over:
// { name: 'Name', msg: 'Their wish' }
export const FEATURED_WISHES = [
  { name: 'Aloshy', msg: 'Best wishes' },
  { name: 'Ansuuiiu', msg: 'Aww 🥹🥹 ... Waiting for that day😘😘😘' },
  { name: 'Ansuuuu', msg: 'Aww 🥹🥹 waiting for your big day😘❤️' },
]
