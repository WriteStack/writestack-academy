import { AcademyHeader } from "@/components/academy-header";
import { AcademyLibrary } from "@/components/academy-library";
import { TryWriteStackCta } from "@/components/try-writestack-cta";

const AcademyPage = () => (
  <>
    <AcademyHeader />
    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8 sm:px-6 sm:py-10">
      <AcademyLibrary />
      <div className="pt-6">
        <TryWriteStackCta />
      </div>
    </main>
  </>
);

export default AcademyPage;
