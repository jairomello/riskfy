import { DomainCrudPage } from "./DomainCrudPage";

export function CategoriasPage() {
  return <DomainCrudPage title="Categorias" endpoint="/api/categorias" fields={[{ key: "nome", label: "Nome" }]} />;
}