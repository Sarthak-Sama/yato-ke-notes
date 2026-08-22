import { requireOwnerPage } from "@/lib/auth/owner";

export default async function OwnerDashboardPage() {
  await requireOwnerPage();
  return <main>Owner dashboard</main>;
}
