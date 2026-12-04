import Loader from "@/components/Loader";
import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/Hero";
import CompanyWall from "@/components/CompanyWall";
import Features from "@/components/Features";
import Steps from "@/components/Steps";
import Dossier from "@/components/Dossier";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Dock from "@/components/Dock";

export default function Page() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <main>
        <Hero />
        <CompanyWall />
        <Features />
        <Steps />
        <Dossier />
        <Pricing />
        <Faq />
      </main>
      <footer className="footer">
        <p className="wordmark" aria-label="OA Wallah">OA Wallah</p>
        <div>
          <span>Made for Chitkara University students.</span>
          <span>Not affiliated with any company shown.</span>
        </div>
      </footer>
      <Dock />
    </>
  );
}
