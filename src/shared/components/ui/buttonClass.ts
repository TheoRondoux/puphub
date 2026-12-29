export interface ButtonStyle {
  /** Outline is for the secondary, destructive or dismissive actions. */
  variant?: 'primary' | 'outline';
}

export function buttonClass({ variant = 'primary' }: ButtonStyle, className = '') {
  return `btn ${variant === 'outline' ? 'btn-outline' : ''} ${className}`;
}
