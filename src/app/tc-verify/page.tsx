import TCVerifyLookup from "@/components/tc-verify/tc-verify-lookup";
import AdmissionEnquiry from "@/components/admission-enquiry";
import Branches from "@/components/branches";

export const metadata = {
  title: "TC Verification | Beersheba School",
  description: "Official Transfer Certificate Verification Portal for Beersheba Senior Secondary School, Almora.",
};

export default function TCVerifyPage() {
  return (
    <main>
      <TCVerifyLookup />
      <Branches />
      <AdmissionEnquiry />
    </main>
  );
}
