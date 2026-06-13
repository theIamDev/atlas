import Dashboard from "@/components/dashboard/layout/dashboard";
import Providers from "@/packages/nProgressBar/progressBarProvider";
import { SessionProvider } from "@/packages/auth2/client/authentication/sessionContext";
import { ApiProvider } from "@/packages/apiServices/apiContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <ApiProvider>
        <Dashboard>
          <Providers>{children}</Providers>
        </Dashboard>
      </ApiProvider>
    </SessionProvider>
  );
}
