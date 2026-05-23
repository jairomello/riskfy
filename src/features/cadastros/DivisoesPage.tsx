import { DomainCrudPage } from "./DomainCrudPage";

export function DivisoesPage() {
  return <DomainCrudPage title="Divisões" endpoint="/api/divisoes" fields={[{ key: "nome_divisao", label: "Nome" }]} nameKey="nome_divisao" />;
}