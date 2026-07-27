import {
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  Info,
  Loader2,
  Ban,
  Circle,
} from 'lucide-react';

/* Centralized semantic status registry.
   Add a business status here once; StatusBadge/Dot/Icon/Label/Card and
   table filter options all read from this single source. */
export const statusConfig = {
  active: {
    label: { ar: 'نشط', en: 'Active' },
    variant: 'success',
    icon: CheckCircle2,
  },
  pending: {
    label: { ar: 'قيد الانتظار', en: 'Pending' },
    variant: 'warning',
    icon: Clock,
  },
  rejected: {
    label: { ar: 'مرفوض', en: 'Rejected' },
    variant: 'danger',
    icon: XCircle,
  },
  inactive: {
    label: { ar: 'غير نشط', en: 'Inactive' },
    variant: 'neutral',
    icon: Ban,
  },
  processing: {
    label: { ar: 'قيد المعالجة', en: 'Processing' },
    variant: 'processing',
    icon: Loader2,
  },
  warning: {
    label: { ar: 'تنبيه', en: 'Warning' },
    variant: 'warning',
    icon: AlertTriangle,
  },
  info: {
    label: { ar: 'معلومة', en: 'Info' },
    variant: 'info',
    icon: Info,
  },
  draft: {
    label: { ar: 'مسودة', en: 'Draft' },
    variant: 'neutral',
    icon: Circle,
  },
};

export const statusVariants = [
  'default',
  'neutral',
  'info',
  'success',
  'warning',
  'danger',
  'processing',
];

export function getStatus(key) {
  return statusConfig[key] ?? statusConfig.draft;
}

export function getStatusOptions(locale = 'en') {
  return Object.entries(statusConfig).map(([value, cfg]) => ({
    value,
    label: cfg.label[locale] ?? cfg.label.en,
  }));
}
