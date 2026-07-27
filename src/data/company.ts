export const company = {
  name: "PPC Copiadora",
  segment: "Gráfica rápida, copiadora e plotagem",
  phone: "(15) 3224-3619",
  phoneHref: "tel:+551532243619",
  email: "copiadorappc@copiadorappc.com.br",
  address: {
    street: "Rua Maria Cinto de Biaggi, 155",
    district: "Santa Rosália",
    city: "Sorocaba",
    state: "SP",
  },
  services: [
    "Plotagem",
    "Gráfica rápida",
    "Cópias em preto e branco e coloridas",
    "Cartões de visita",
    "Banners",
    "Cardápios",
    "Cartazes",
    "Convites",
    "Crachás",
    "Apostilas e encadernações",
    "Impressões em grandes formatos",
  ],
} as const;

export const companyAddress = `${company.address.street}, ${company.address.district}, ${company.address.city} - ${company.address.state}`;

export const companyMapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyAddress)}`;

export const companyDirectionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(companyAddress)}`;

export const companyMapsEmbedHref = `https://www.google.com/maps?q=${encodeURIComponent(companyAddress)}&output=embed`;
