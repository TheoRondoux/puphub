const variants = {
  /** Main action of a form or dialog. */
  primary: 'border-caramel bg-caramel font-extrabold',
  /** Destructive or dismissive action. */
  secondary: 'border-caramel bg-transparent font-bold',
  /** Solid highlight among neutral buttons. */
  accent: 'border-caramel bg-caramel font-bold',
  neutral: 'border-caramel bg-milk font-bold',
};

const shapes = {
  block: 'rounded-2xl',
  pill: 'rounded-full',
};

export interface ButtonStyle {
  variant?: keyof typeof variants;
  shape?: keyof typeof shapes;
}

export function buttonClass({ variant = 'primary', shape = 'block' }: ButtonStyle, className = '') {
  return `flex min-h-12 items-center justify-center gap-1.5 border px-4 disabled:opacity-60 ${variants[variant]} ${shapes[shape]} ${className}`;
}
