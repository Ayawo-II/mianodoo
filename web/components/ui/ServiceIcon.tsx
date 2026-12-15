import {
  Calculator,
  Users,
  ClipboardList,
  Gavel,
  Cpu,
  Layers,
  MapPin,
  ShieldCheck,
  Target,
  MonitorSmartphone,
  Lock,
  type LucideIcon,
} from 'lucide-react';

const map: Record<string, LucideIcon> = {
  Calculator,
  Users,
  ClipboardList,
  Gavel,
  Cpu,
  Layers,
  MapPin,
  ShieldCheck,
  Target,
  MonitorSmartphone,
  Lock,
};

export function ServiceIcon({
  name,
  className = 'h-6 w-6',
}: {
  name: string;
  className?: string;
}) {
  const Icon = map[name] ?? Layers;
  return <Icon className={className} aria-hidden="true" />;
}
