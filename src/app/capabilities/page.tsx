import type { Metadata } from "next";
import CapabilitiesDeck from "@/components/capabilities/CapabilitiesDeck";

export const metadata: Metadata = {
  title: "Capabilities | Backroads Pictures",
  description:
    "Backroads Pictures is a leading storytelling studio for adventure, sustainability, and innovation, creating films that move people and drive real-world change.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CapabilitiesPage() {
  return <CapabilitiesDeck />;
}
