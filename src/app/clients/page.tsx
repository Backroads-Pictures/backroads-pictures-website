import { getAllClients } from "@/lib/clients";
import ClientsHero from "@/components/clients/ClientsHero";
import ClientsGrid from "@/components/clients/ClientsGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Clients",
  description:
    "Backroads Pictures has partnered with world-class brands, networks, and organizations including Netflix, HBO, National Geographic, Rolex, and the United Nations.",
  path: "/clients",
});

export default function ClientsPage() {
  const clients = getAllClients();

  return (
    <main className="min-h-screen">
      <ClientsHero />

      <section className="px-6 pb-24 md:px-10 lg:pb-32 bg-brand-bg">
        <div className="mx-auto max-w-[1600px]">
          <ClientsGrid clients={clients} />
        </div>
      </section>
    </main>
  );
}
