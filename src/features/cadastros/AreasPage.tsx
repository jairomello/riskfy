import { DomainCrudPage } from "./DomainCrudPage";

export function AreasPage() {
  return <DomainCrudPage title="Áreas" endpoint="/api/areas" fields={[{ key: "nome_area", label: "Nome" }]} nameKey="nome_area" />;
}