const addressText =
  'Jl. Kedaung Gang Tengah No. 76, Kel. Cimuning, Kec. Mustika Jaya, Kota Bekasi, Jawa Barat';

export const company = {
  name: 'CV. Surya Terang Sejahtera',
  shortName: 'CV. STS',
  contactPerson: 'Agus Jumadi',
  phones: [
    {
      id: 'primary',
      display: '0812-8080-6155',
      intl: '6281280806155',
      whatsapp: true,
    },
    {
      id: 'secondary',
      display: '0857-1859-7278',
      intl: '6285718597278',
      whatsapp: true,
    },
  ],
  email: 'suryaterangsejahtera@gmail.com',
  address: addressText,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`,
  mapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(addressText)}&output=embed`,
  npwp: '96.265.978.5-432.000',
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
