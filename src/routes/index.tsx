import { currentYearMonth } from "@/lib/utils/current-year-month";
import { getAppState } from "@/services/settings/get-app-state";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  ssr: false,
  beforeLoad: async () => {
    const appState = await getAppState();

    if (!appState.isAppInit) {
      throw redirect({ to: "/welcome", replace: true });
    }

    throw redirect({
      to: "/app",
      search: { yearMonth: currentYearMonth() },
      replace: true,
    });
  },
});
