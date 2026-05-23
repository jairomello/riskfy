import { DomainCrudPage } from "./DomainCrudPage";

export function GerentesPage() {
  return (
    <DomainCrudPage
      title="Gerentes"
      endpoint="/api/gerentes"
      fields={[
        { key: "nome_gerente", label: "Nome" },
        { key: "email_gerente", label: "Email", type: "email" },
      ]}
      nameKey="nome_gerente"
    />
  );
}