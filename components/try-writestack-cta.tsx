import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const SIGN_UP_URL =
  "https://writestack.io?utm_source=writestack-academy&utm_medium=video&utm_campaign=writestack-academy&utm_content=academy-home";

export const TryWriteStackCta = () => (
  <section className="flex flex-col items-start gap-6 rounded-xl border border-border bg-muted/50 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
    <div className="flex flex-col gap-1">
      <h2 className="text-xl font-semibold">Ready to grow your Substack?</h2>
      <p className="text-sm text-muted-foreground">
        Join thousands of creators using WriteStack to turn readers into
        subscribers.
      </p>
    </div>
    <a
      href={SIGN_UP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonVariants()}
    >
      Try WriteStack Free
      <ArrowRight aria-hidden="true" />
    </a>
  </section>
);
