export interface ColorVariant {
  name: string;
  gradient: string;
  ring: string;
  swatch: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Review {
  id: number;
  name: string;
  date: string;
  rating: number;
  text: string;
  verified: boolean;
}

export const colorVariants: ColorVariant[] = [
  {
    name: 'Midnight Gold',
    gradient: 'radial-gradient(ellipse at 30% 20%, #2a1f0a 0%, #1a1510 25%, #0d0b08 50%, #0a0a0f 80%)',
    ring: 'ring-amber-500',
    swatch: 'bg-gradient-to-br from-amber-700 to-amber-950',
  },
  {
    name: 'Arctic Silver',
    gradient: 'radial-gradient(ellipse at 30% 20%, #1a1d2a 0%, #12141f 25%, #0b0c14 50%, #0a0a0f 80%)',
    ring: 'ring-slate-400',
    swatch: 'bg-gradient-to-br from-slate-400 to-slate-700',
  },
  {
    name: 'Rose Noir',
    gradient: 'radial-gradient(ellipse at 30% 20%, #2a0f1a 0%, #1a0c12 25%, #0f080b 50%, #0a0a0f 80%)',
    ring: 'ring-rose-500',
    swatch: 'bg-gradient-to-br from-rose-500 to-rose-950',
  },
];

export const features: Feature[] = [
  {
    icon: 'volume',
    title: 'Adaptive Noise Cancellation',
    description: 'AI-powered ANC dynamically adjusts to your environment, blocking up to 98% of ambient noise for immersive listening.',
  },
  {
    icon: 'battery',
    title: '40-Hour Battery Life',
    description: 'Marathon listening sessions with quick-charge support — 5 minutes of charging delivers 3 hours of playback.',
  },
  {
    icon: 'audio',
    title: 'Hi-Res Audio Certified',
    description: 'Custom 40mm beryllium drivers deliver studio-grade sound with LDAC and aptX Adaptive codec support.',
  },
  {
    icon: 'comfort',
    title: 'Cloud-Soft Comfort',
    description: 'Memory foam ear cushions wrapped in protein leather with adaptive headband pressure distribution for all-day wear.',
  },
];

export const specs: Spec[] = [
  { label: 'Driver Size', value: '40mm Beryllium' },
  { label: 'Frequency Response', value: '4Hz – 40kHz' },
  { label: 'Impedance', value: '32 Ohms' },
  { label: 'Sensitivity', value: '105 dB/mW' },
  { label: 'Bluetooth Version', value: '5.3 with Multipoint' },
  { label: 'Codecs', value: 'LDAC, aptX Adaptive, AAC, SBC' },
  { label: 'Battery Life', value: '40 hours (ANC on) / 60 hours (ANC off)' },
  { label: 'Charging', value: 'USB-C, 5 min = 3 hrs playback' },
  { label: 'Weight', value: '254g' },
  { label: 'Noise Cancellation', value: 'Adaptive ANC with Transparency Mode' },
  { label: 'Microphones', value: '6-mic array with beamforming' },
  { label: 'Water Resistance', value: 'IPX4 splash-proof' },
];

export const reviews: Review[] = [
  {
    id: 1,
    name: 'Marcus Chen',
    date: 'March 12, 2026',
    rating: 5,
    text: 'These headphones completely transformed my daily commute. The noise cancellation is otherworldly — I can\'t hear the subway at all. Sound quality rivals my home studio monitors. Worth every penny.',
    verified: true,
  },
  {
    id: 2,
    name: 'Sarah Mitchell',
    date: 'March 8, 2026',
    rating: 4,
    text: 'Incredible sound stage and the comfort is unmatched. I wear these for 8-hour work sessions without any fatigue. Only wish the carrying case was a bit more compact for travel.',
    verified: true,
  },
  {
    id: 3,
    name: 'James Okafor',
    date: 'February 28, 2026',
    rating: 5,
    text: 'As an audio engineer, I\'m extremely picky about headphones. The Aether Pro delivers flat, accurate response with enough low-end warmth to make casual listening enjoyable. The LDAC support is a game-changer.',
    verified: true,
  },
  {
    id: 4,
    name: 'Elena Rodriguez',
    date: 'February 20, 2026',
    rating: 4,
    text: 'Beautiful design and the Midnight Gold color is stunning in person. Battery life is exactly as advertised — I charged them once and they lasted almost a full work week. The app could use some polish though.',
    verified: false,
  },
  {
    id: 5,
    name: 'David Park',
    date: 'February 15, 2026',
    rating: 5,
    text: 'Upgraded from a well-known competitor and the difference is night and day. The spatial audio feature makes movies feel like a private cinema. The multipoint Bluetooth switching between my laptop and phone is seamless.',
    verified: true,
  },
];