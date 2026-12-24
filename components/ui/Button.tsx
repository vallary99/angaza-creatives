import Link from "next/link";
import type { ComponentProps } from "react";

const looks = { light: "btn btn-light", wine: "btn btn-wine", line: "btn btn-line", lineLight: "btn btn-line-light" } as const;
type Look = keyof typeof looks;

export function ButtonLink({ look = "wine", className = "", ...props }: ComponentProps<typeof Link> & { look?: Look }) {
  return <Link className={`${looks[look]} ${className}`} {...props} />;
}
export function Button({ look = "wine", className = "", type = "button", ...props }: ComponentProps<"button"> & { look?: Look }) {
  return <button type={type} className={`${looks[look]} ${className}`} {...props} />;
}
