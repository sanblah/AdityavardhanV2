import type { ComponentProps } from "react";
import Link from "next/link";

type NavigationLinkProps = ComponentProps<"a"> & { href: string };

export function NavigationLink({ href, ...props }: NavigationLinkProps) {
    // Native fragment navigation also scrolls when the current hash is clicked again.
    if (href.startsWith("/#")) return <a href={href} {...props} />;
    return <Link href={href} {...props} />;
}
