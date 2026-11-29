import { SiteHero } from "@/components/site-hero";
import { SiteServices } from "@/components/site-services";
import { SiteProcess } from "@/components/site-process";
import { SiteAbout } from "@/components/site-about";

export default function Home() {
  return (
    <main className="flex-1">
      <SiteHero />
      <SiteServices />
      <SiteProcess />
      <SiteAbout />
    </main>
  );
}
