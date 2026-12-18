import Section from "@/components/ui/Section";
import ContactCTA from "@/components/ContactCTA";

export const metadata = { title: "Contact | Raudina Hibati Sani" };

export default function ContactPage() {
  return (
    <Section id="contact" tone="deep" wave={false} stars tint="blue" bubbles={8} seed={7} className="py-12 sm:py-20">
      <ContactCTA />
    </Section>
  );
}
