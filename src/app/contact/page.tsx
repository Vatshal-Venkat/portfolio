import ContactSection from "@/components/ContactSection";
import SectionTitle from "@/components/SectionTitle";

export default function ContactPage() {
  return (
    <div style={{ minHeight: "calc(100vh - 120px)", display: "flex", alignItems: "center", paddingTop: "100px", paddingBottom: "100px" }}>
      <div className="container">
        <SectionTitle part={7} label="Secure Contact Console" as="h1" />
        <ContactSection />
      </div>
    </div>
  );
}