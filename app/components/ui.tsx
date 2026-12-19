import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
};

export function Button({ children, variant = "primary", external, className = "", ...props }: ButtonProps) {
  return (
    <a
      className={`button button-${variant} ${className}`.trim()}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}

export function Panel({ children, className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`panel ${className}`.trim()} {...props}>{children}</div>;
}

export function Tile({ children, className = "", ...props }: HTMLAttributes<HTMLElement>) {
  return <article className={`tile ${className}`.trim()} {...props}>{children}</article>;
}
