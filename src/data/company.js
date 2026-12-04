const addressText =
  'Jl. Kedaung Gang Tengah No. 76, Kel. Cimuning, Kec. Mustika Jaya, Kota Bekasi, Jawa Barat';

const mapsQuery =
  'IGS Filtration, Jl. Kedaung Gang Tengah No. 76, Cimuning, Mustika Jaya, Kota Bekasi';

export const company = {
  name: 'CV. Surya Terang Sejahtera',
  shortName: 'CV. STS',
  contactPerson: 'Agus Jumadi',
  phones: [
    {
      id: 'primary',
      display: '0857-1859-7278',
      intl: '6285718597278',
      whatsapp: true,
    },
  ],
  email: 'suryaterangsejahtera@gmail.com',
  address: addressText,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
  mapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`,
  companyProfilePdf: '/CV-Surya-Terang-Sejahtera-Company-Profile.pdf',
  // TODO: Konfirmasi jam operasional resmi workshop
  hours: {
    id: 'Senin–Sabtu, 08.00–17.00 WIB',
    en: 'Monday–Saturday, 08:00–17:00 WIB',
  },
  serviceArea: {
    id: 'Bekasi, Cikarang, Karawang & Jabodetabek',
    en: 'Bekasi, Cikarang, Karawang & Greater Jakarta',
  },
};
