import Layout, { PageHeader } from "../components/layout/Layout";
import MembershipSection from "../components/membership/MembershipSection";

const Membership = () => (
  <Layout>
    <PageHeader title="Cómo ser miembro">Son tres pasos. Participas desde el capítulo que elijas.</PageHeader>
    <MembershipSection standalone />
  </Layout>
);

export default Membership;
