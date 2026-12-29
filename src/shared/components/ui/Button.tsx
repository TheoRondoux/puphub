import type { ButtonHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router';
import { buttonClass, type ButtonStyle } from './buttonClass';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyle;

export function Button({ variant, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant }, className)} {...props} />;
}

export function ButtonLink({ variant, className, ...props }: LinkProps & ButtonStyle) {
  return <Link className={buttonClass({ variant }, className as string)} {...props} />;
}
