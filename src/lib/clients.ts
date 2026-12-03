import clientsData from "@/data/clients.json";
import type { Client } from "@/types";

export function getAllClients(): Client[] {
  return (clientsData as Client[]).sort((a, b) => a.order - b.order);
}
