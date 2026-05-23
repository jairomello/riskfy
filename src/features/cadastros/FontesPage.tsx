import { DomainCrudPage } from "./DomainCrudPage";

export function FontesPage() {
  return <DomainCrudPage title="Fontes" endpoint="/api/fontes" fields={[{ key: "nome", label: "Nome" }]} />;
}