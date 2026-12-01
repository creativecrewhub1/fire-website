import {
  BellRing,
  Droplets,
  Flame,
  Camera,
  Wrench,
  Fingerprint,
} from 'lucide-react';

const ICON_MAP = {
  BellRing,
  Droplets,
  Flame,
  Camera,
  Wrench,
  Fingerprint,
};

export default function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const Icon = ICON_MAP[name] || Flame;
  return <Icon className={className} />;
}
