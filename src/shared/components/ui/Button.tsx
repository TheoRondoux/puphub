import type { ButtonHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router';
import { buttonClass, type ButtonStyle } from './buttonClass';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyle;

export function Button({ variant, shape, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, shape }, className)} {...props} />;
}

export function ButtonLink({ variant, shape, className, ...props }: LinkProps & ButtonStyle) {
  return <Link className={buttonClass({ variant, shape }, className as string)} {...props} />;
}
