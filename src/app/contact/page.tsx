import ContactHero from "@/components/contact/ContactHero";

export const metadata = {
  title: "Contact | Backroads Pictures",
  description:
    "Get in touch with Backroads Pictures. We'd love to hear about your next project.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <ContactHero />
    </main>
  );
}
