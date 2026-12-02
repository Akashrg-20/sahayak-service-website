import { Home, Briefcase, HeartHandshake, MapPin } from 'lucide-react';

const ICONS = { Home, Briefcase, HeartHandshake, MapPin };

export default function Icon({ name, size = 22 }) {
  const Cmp = ICONS[name] || MapPin;
  return <Cmp size={size} aria-hidden="true" />;
}
