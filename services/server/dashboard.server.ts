import { dashboardMock } from "@/mocks/dashboard";
import { Dashboard } from "@/types/dashboard.types";

export async function getDashboard(): Promise<Dashboard> {
  return Promise.resolve(dashboardMock);
}
