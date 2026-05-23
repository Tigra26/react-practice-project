import clsx from "clsx";
import css from "./Button.module.css";
import { BsFillFilePersonFill } from "react-icons/bs";
import type { MouseEventHandler } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary";
  text: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export default function Button({ variant, text, onClick }: ButtonProps) {
  return (
    <button
      className={clsx(css.button, variant && css[variant])}
      onClick={onClick}
    >
      <BsFillFilePersonFill className={css.icon} size={24} /> {text}
    </button>
  );
}
