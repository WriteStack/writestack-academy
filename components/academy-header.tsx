import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { WRITESTACK_APP_URL } from "@/lib/academy-url";

export const AcademyHeader = () => (
  <header className="border-b border-border">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
      <Link
        href="/"
        className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <Image src="/logo.png" alt="" width={32} height={32} priority />
        <span className="text-lg font-semibold">WriteStack</span>
        <span className="text-lg text-muted-foreground">Academy</span>
      </Link>
      <a
        href={WRITESTACK_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({ variant: "outline", size: "sm" })}
      >
        <span>
          Open <span className="sr-only sm:not-sr-only">WriteStack</span>
        </span>
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  </header>
);
