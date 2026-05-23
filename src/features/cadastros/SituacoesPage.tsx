import { DomainCrudPage } from "./DomainCrudPage";

export function SituacoesPage() {
  return <DomainCrudPage title="Situações" endpoint="/api/situacoes" fields={[{ key: "nome", label: "Nome" }]} />;
}