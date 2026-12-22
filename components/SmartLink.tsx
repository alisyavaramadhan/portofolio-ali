import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "children"
> & {
  href: string;
  className?: string;
  children: ReactNode;
};

export default function SmartLink({
  href,
  className,
  children,
  download,
  ...rest
}: Props) {
  if (href.startsWith("/") && !download) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className} download={download} {...rest}>
      {children}
    </a>
  );
}
