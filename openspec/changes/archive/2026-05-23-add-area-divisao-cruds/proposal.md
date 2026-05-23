## Why

Na implementação de CRUDs de domínio (change `add-domain-cruds`), as páginas de Áreas e Divisões não foram incluídas. Ambas as tabelas (`tb_areas`, `tb_divisoes`) e endpoints REST já existem no sistema, usados nos filtros de escopo e no cadastro de projetos. Falta apenas expô-las na sidebar "Cadastros" com páginas de gerenciamento.

## What Changes

- Adicionar links "Áreas" e "Divisões" na seção "Cadastros" da sidebar
- Criar páginas `AreasPage` e `DivisoesPage` usando o componente `DomainCrudPage` já existente
- Registrar as novas rotas `/cadastros/areas` e `/cadastros/divisoes` no React Router
- Adicionar endpoint PUT nas APIs de áreas e divisões para permitir edição (atualmente só têm GET/POST/DELETE)

## Capabilities

### New Capabilities
<!-- Nenhuma — alteração incremental em capability existente -->

### Modified Capabilities
- `domain-cruds`: Adicionar Áreas e Divisões à lista de cadastros de domínio gerenciáveis pela sidebar

## Impact

- **API**: Adicionar PUT a `src/api/areas.ts` e `src/api/divisoes.ts` (seguindo padrão já aplicado em gerentes/projetos)
- **Frontend**: 2 novos componentes página em `src/features/cadastros/`, 2 novas rotas no App.tsx
- **Sidebar**: 2 novos links na seção "Cadastros"
