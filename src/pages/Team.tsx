import Layout, { PageHeader } from "../components/layout/Layout";
import TeamSection from "../components/team/TeamSection";
import ActiveMembers from "../components/members/ActiveMembers";

const Team = () => (
  <Layout>
    <PageHeader title="Directiva y miembros">Las personas que forman la SCE de Ingeniería de Sistemas.</PageHeader>
    <TeamSection standalone />
    <ActiveMembers />
  </Layout>
);

export default Team;
