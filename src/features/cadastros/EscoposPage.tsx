import { DomainCrudPage } from "./DomainCrudPage";

export function EscoposPage() {
  return <DomainCrudPage title="Escopos" endpoint="/api/escopos" fields={[{ key: "nome", label: "Nome" }]} />;
}