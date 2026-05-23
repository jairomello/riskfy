import { DomainCrudPage } from "./DomainCrudPage";

export function AnalisesPage() {
  return <DomainCrudPage title="Análises" endpoint="/api/analises" fields={[{ key: "nome", label: "Nome" }]} />;
}