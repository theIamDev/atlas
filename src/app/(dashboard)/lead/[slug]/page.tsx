import LeadPageLayout from "@/components/lead/layout/leadPageLayout";
import ProtectedRoute from "@/packages/auth2/client/authorization/protectedRoute";
import ACCESS from "@/global/roles";

interface LeadPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const LeadPage = async ({ params }: LeadPageProps) => {
  const resolvedParams = await params;

  return (
    <>
      <ProtectedRoute requiredRole={ACCESS.PUBLIC}>
        <LeadPageLayout leadId={resolvedParams.slug} />
      </ProtectedRoute>
    </>
  );
};

export default LeadPage;
