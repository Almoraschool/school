import About from "@/components/about/about";
import OurDesc from "@/components/about/our-desc";
import AdmissionEnquiry from "@/components/admission-enquiry";
import Banner from "@/components/banner";
import Branches from "@/components/branches";
import AccountDetails from "@/components/academics/account-details";


export default function Home() {
  return (
    <main className="">
      <Banner
        source="/assets/image/about.jpg"
        title="About School"
        description="Beersheba - Almora"
      />
      <About />
      <OurDesc />
      <AccountDetails />

      <Branches />
      <AdmissionEnquiry />
    </main>
  );
}
