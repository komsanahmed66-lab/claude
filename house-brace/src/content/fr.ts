import type { Dictionary } from './types';

// Source: copy/copy-fr.md. Keep in sync with that file (npm run check:copy).
export const fr: Dictionary = {
  meta: {
    title: 'House Brace — Conciergerie privée en Égypte',
    description:
      'Jets privés, hélicoptères, chauffeurs, convois, hôtels et villas, yachts et le désert. Un appel, aucune limite.',
  },
  whatsappInterest: 'Bonjour House Brace, je m’intéresse à : {item}',
  nav: { home: 'Accueil', house: 'La Maison', services: 'Services', journeys: 'Voyages', menu: 'Menu', close: 'Fermer', next: 'Suivant', discover: 'Découvrir' },
  cover: { label: 'Conciergerie privée · Égypte' },
  manifesto: {
    heading: 'Pour ceux qui / attendent *tout.*',
    line: 'Une maison · Un appel · Aucune limite',
  },
  about: {
    eyebrow: 'Votre ami privé en Égypte',
    heading: 'Pas pour / *tout le monde.*',
    paragraphs: [
      'House Brace est une conciergerie privée en Égypte. Par choix, nous n’accueillons que quelques invités à la fois.',
      'Nous accompagnons célébrités, artistes et personnalités VIP. Avec nous, l’Égypte devient votre maison : un appel, et tout est déjà prêt.',
      'Voyez-nous comme votre ami de confiance en Égypte. Tout, à tout moment, en toute discrétion.',
    ],
  },
  host: {
    eyebrow: 'Votre hôte personnel',
    heading: 'Vous rêvez. / *Nous organisons.*',
    withYou: { title: 'À vos côtés', text: 'De l’atterrissage au départ, à chaque étape du voyage.' },
    sos: { title: 'Votre SOS', text: 'À un appel ou un message, 24h/24. *Réglé en quelques minutes.*' },
  },
  index: {
    eyebrow: 'Toutes les options, une seule maison',
    heading: 'Tout, / *orchestré.*',
    items: {
      jets: { number: '01', title: 'Jets privés' },
      helicopters: { number: '02', title: 'Hélicoptères' },
      chauffeur: { number: '03', title: 'Chauffeurs privés' },
      convoys: { number: '04', title: 'Convois' },
      stays: { number: '05', title: 'Hôtels & villas' },
      yacht: { number: '06', title: 'Yachts' },
      desert: { number: '07', title: 'Le désert' },
      afterdark: { number: '08', title: 'La nuit' },
    },
  },
  services: {
    jets: {
      number: 'N° 01',
      title: 'Jets *privés*',
      lines: ['Affrètement, toute destination', 'Terminal VIP', 'Fast track, aller et retour'],
    },
    helicopters: {
      number: 'N° 02',
      title: '*Hélicoptères*',
      lines: ['De la ville à la côte', 'Transferts dans le désert', 'Survols panoramiques'],
    },
    chauffeur: {
      number: 'N° 03',
      title: 'Chauffeurs / *privés*',
      lines: ['Rolls-Royce, Maybach et plus', 'Jour et nuit', 'Accueil au pied de l’avion'],
    },
    convoys: {
      number: 'N° 04',
      title: '*Convois*',
      lines: ['Flottes Maybach', 'Classe G et Classe V', 'Événements et délégations', 'Toute taille · Sur mesure'],
    },
    stays: {
      number: 'N° 05',
      title: 'Hôtels *& villas*',
      lines: ['Hôtels cinq étoiles · Villas privées · Résidences avec personnel'],
    },
    yacht: {
      number: 'N° 06',
      title: '*Yachts*',
      lines: ['Toutes tailles', 'Toutes les côtes', 'Équipage et chef'],
    },
    desert: {
      number: 'N° 07',
      title: 'Le *désert*',
      lines: ['Chevaux arabes · Buggies · Dîner sous les étoiles'],
    },
    afterdark: {
      number: 'N° 08',
      title: 'La / *nuit*',
      lines: ['Haute gastronomie', 'Rooftops et lounges', 'Événements privés'],
    },
  },
  choose: {
    eyebrow: 'Votre voyage',
    heading: 'Choisissez votre *voyage.*',
    line: 'Choisissez  ·  Contactez-nous',
    options: {
      discover: { numeral: 'I', title: 'Découvrir l’Égypte', subtitle: 'Le Caire et Gizeh' },
      gouna: { numeral: 'II', title: 'El Gouna', subtitle: 'Lagons et marina' },
      hurghada: { numeral: 'III', title: 'Hurghada', subtitle: 'Mer Rouge et îles' },
      northcoast: { numeral: 'IV', title: 'Côte Nord', subtitle: 'Villas au bord de mer' },
      events: { numeral: 'V', title: 'Événements', subtitle: 'Convois et délégations' },
      measure: { numeral: 'VI', title: 'Sur mesure', subtitle: 'Votre rêve, réalisé' },
    },
  },
  closing: { heading: 'Contactez-nous' },
};
