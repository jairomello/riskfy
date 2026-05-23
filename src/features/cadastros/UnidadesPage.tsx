import { DomainCrudPage } from "./DomainCrudPage";

export function UnidadesPage() {
  return <DomainCrudPage title="Unidades" endpoint="/api/unidades" fields={[{ key: "nome_unidade", label: "Nome" }]} nameKey="nome_unidade" />;
}