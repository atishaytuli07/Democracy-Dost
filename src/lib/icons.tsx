import {
  Ban,
  BarChart3,
  Brush,
  Flower2,
  IdCard,
  MapPin,
  Megaphone,
  Mic,
  PartyPopper,
  PawPrint,
  ReceiptText,
  ScrollText,
  TreePine,
  Vote,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Ban,
  BarChart3,
  Brush,
  Flower2,
  IdCard,
  MapPin,
  Megaphone,
  Mic,
  PartyPopper,
  PawPrint,
  ReceiptText,
  ScrollText,
  TreePine,
  Vote,
};

export function ContentIcon({
  name,
  size = 20,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const Icon = ICONS[name];
  if (!Icon) return null;
  return <Icon size={size} aria-hidden="true" className={className} />;
}
