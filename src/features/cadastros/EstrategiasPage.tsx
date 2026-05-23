import { DomainCrudPage } from "./DomainCrudPage";

export function EstrategiasPage() {
  return <DomainCrudPage title="Estratégias" endpoint="/api/estrategias" fields={[{ key: "nome", label: "Nome" }]} />;
}