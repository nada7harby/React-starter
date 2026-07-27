import { clsx } from 'clsx';

/* Safely merge class name lists/conditionals. */
export function cn(...inputs) {
  return clsx(...inputs);
}
