<h1 align="center">📅 Gerenciador de Eventos 📅</h1>

<div style="border: 1px solid #ccc; display: inline-block;">
  <img src="preview.png" alt="Imagem do projeto" width="100%">
</div>

## ℹ️ Sobre
Este projeto é uma **aplicação web desenvolvida em React e TypeScript** para **criação e gerenciamento de eventos, prazos e categorias**.  
O objetivo é oferecer uma solução prática e acessível para organização de compromissos e datas importantes, aplicando padrões modernos do **ecossistema React**, incluindo arquitetura por features, Context API, hooks personalizados, validação com schema e testes automatizados.

#### 📍 Acesse o link: https://gerenciador-eventos-swart.vercel.app/

---

## 📋 Funcionalidades

### Eventos
- **Criação e edição de eventos via modal** informando:
  - Nome
  - Data do evento (aceita data de hoje ou futura; ao editar um evento expirado, permite manter a data original)
  - Categoria (opcional)
  - Descrição com **contador de caracteres** (`0/150`, opcional)
- **Visualização flexível:**
  - Alternância entre **Cards** e **Lista** (*segmented control* com ícones)
  - Persistência do modo de exibição via `localStorage`
- **Resumo rápido (KPIs clicáveis):**
  - Contadores de **Total**, **Ativos**, **Próx. 7 dias** e **Expirados** que também funcionam como atalho de filtro
- **Busca e filtros:**
  - Busca em tempo real por **nome ou descrição**
  - Filtro por **categoria** (chips coloridos + opção *"Sem categoria"*) e por **status**
  - Botão para **limpar filtros** e *empty states* dedicados
- **Ordenação de eventos:**
  - Sem ordenação
  - Menor prazo primeiro
  - Maior prazo primeiro
  - Nome (A → Z)
  - Nome (Z → A)
- **Visualização inteligente de tempo:**
  - Exibição amigável para **"Hoje!"**, **"Amanhã"** e **"Ontem"**
  - Alternância entre **dias, semanas ou meses** (com cálculo de meses via `date-fns`)
  - **Persistência da unidade escolhida por evento** no `localStorage`
  - **Barra de progresso acessível** (`role="progressbar"`) cross-browser com cores por nível de urgência (verde, âmbar e vermelho)
- **Exclusão segura com "Desfazer":**
  - Notificação **Toast** com botão **Desfazer** ao remover um evento

### Categorias
- **CRUD completo** de categorias (criação, listagem, edição e exclusão)
- **Paleta de cores sugeridas** + seletor de cor personalizada
- **Pré-visualização ao vivo** da badge durante a criação/edição
- **Contraste automático** (texto escuro ou claro calculado pela luminância WCAG da cor)
- **Contador de eventos vinculados** em cada card
- Limpeza automática do `categoryId` nos eventos ao excluir uma categoria, com suporte a **Desfazer** (restaurando também o vínculo com os eventos)

### Experiência e Utilitários
- **Tema Claro / Escuro (Dark Mode)** persistido no `localStorage` e respeitando a preferência inicial do sistema
- **Backup de dados:** exportação e importação de eventos e categorias em **JSON**
- **Persistência segura:** leitura protegida com `try/catch` no `localStorage`

---

## 🛠️ Requisitos Técnicos

- **Validação robusta de formulários com schema (`React Hook Form` + `Zod`)**
- **Responsividade:** layout adaptado para desktop, tablet e mobile
- **Acessibilidade:** modais com `role="dialog"`, `aria-modal="true"`, `aria-labelledby` e fechamento por tecla `Escape`; menus e controles com atributos ARIA
- **Cálculo dinâmico de datas e contraste:** lógica pura isolada em `src/utils/`
- **Estado global:** gerenciamento centralizado via Context API com `useCallback` e `useMemo`
- **Ícones centralizados:** SVGs reutilizáveis via componente `<Icon />`

---

## 🧠 Arquitetura e Padrões Utilizados

- **Arquitetura baseada em features:**  
  Organização do código por domínio (`events` e `categories`), facilitando manutenção e escalabilidade.

- **Componentização reutilizável:**  
  Componentes compartilhados centralizados em `src/shared/components`  
  (`Button`, `Input`, `CreateModal`, `Select`, `ItemMenu`, `SectionHeader`, `Icon`, etc.)

- **Separação de responsabilidades:**
  - Lógica de negócio isolada em **hooks personalizados**
  - Estado global encapsulado em **Context Providers**
  - Funções puras em **`src/utils/`**

- **Composição de componentes:**  
  Uso do componente `EventBase` para alternar dinamicamente entre `EventCard` e `EventRow`.

- **CSS Modules + Design Tokens:**  
  Estilos escopados por componente utilizando variáveis semânticas globais para temas claro e escuro.

---

## ⚛️ Hooks e Recursos do React

### Hooks nativos
- `useState` — gerenciamento de estado local
- `useEffect` — efeitos colaterais e sincronização com `localStorage` / DOM
- `useMemo` — otimização de listas filtradas, ordenação e métricas
- `useCallback` — memoização de ações nos providers e modais
- `useContext` — estado global compartilhado
- `useRef` — controle de foco/clique externo e input de importação
- `useId` — IDs acessíveis para modais

### Hooks personalizados
- `useEvents` — CRUD, restauração (*undo*), limpeza de categoria e substituição (importação)
- `useCategories` — CRUD, busca por ID, restauração e substituição
- `useSorter` — lógica e opções de ordenação de eventos
- `useModal` — controle reutilizável de modais
- `useTheme` — alternância e persistência do tema claro/escuro
- `useToast` — disparo de notificações com suporte a ações

---

## 🌐 Gerenciamento de Estado Global

- **Context API** utilizada para:
  - `EventProvider` — gerenciamento de eventos
  - `CategoryProvider` — gerenciamento de categorias
  - `ThemeProvider` — controle do tema claro/escuro
  - `ToastProvider` — fila de notificações com auto-dismiss e botão de ação

---

## 🧭 Roteamento e Navegação

- **React Router** para controle de rotas da aplicação (`/` e `/categories`)
- Uso de `useSearchParams` para edição de eventos e categorias via URL
- `lazy` e `Suspense` para carregamento sob demanda da página de categorias

---

## 🧪 Testes Automatizados

O projeto conta com **testes unitários e de integração** utilizando **Vitest** e **React Testing Library**.

### 🎯 O que é testado:

- **Funções de Data (`src/utils/date.test.ts`):**
  - Cálculo de dias restantes para datas futuras, presentes e passadas
  - Anos bissextos, viradas de ano e entradas inválidas
  - Cálculo da porcentagem restante de progresso
  - Formatação de duração (`Hoje!`, `Amanhã`, `Ontem`, semanas, meses e dias passados)

- **Funções de Cor (`src/utils/color.test.ts`):**
  - Cálculo de contraste automático (`#111827` vs `#ffffff`) para cores claras, escuras, hex de 3 dígitos e fallback para formatos inválidos

- **Validação de Schemas Zod (`src/features/events/schemas/eventSchema.test.ts`):**
  - Validação de payload completo e dados do formulário
  - Aceitação da data de hoje e rejeição de datas passadas na criação
  - Permissão para manter a data original ao editar um evento expirado (`createEventFormSchema`)

- **Gerenciamento de Eventos (`src/providers/EventProvider.test.tsx`):**
  - Inicialização com dados padrão e sincronização com `localStorage`
  - Operações completas de **CRUD** via `useEvents`

- **Gerenciamento de Categorias (`src/providers/CategoryProvider.test.tsx`):**
  - Inicialização, busca por ID via `getCategory` e persistência no `localStorage`
  - Operações completas de **CRUD** via `useCategories`

---

## 📁 Estrutura de Pastas

```text
src
 ┣ features
 ┃ ┣ categories
 ┃ ┗ events
 ┣ hooks
 ┃ ┣ useCategories.ts
 ┃ ┣ useEvents.ts
 ┃ ┣ useModal.ts
 ┃ ┣ useSorter.ts
 ┃ ┣ useTheme.ts
 ┃ ┗ useToast.ts
 ┣ icons
 ┃ ┗ icons.tsx
 ┣ pages
 ┃ ┣ Categories
 ┃ ┗ Events
 ┣ providers
 ┃ ┣ CategoryProvider.tsx
 ┃ ┣ EventProvider.tsx
 ┃ ┣ ThemeProvider.tsx
 ┃ ┗ ToastProvider.tsx
 ┣ shared
 ┃ ┣ components
 ┃ ┗ layout
 ┣ test
 ┃ ┗ setup.ts
 ┗ utils
   ┣ color.ts
   ┗ date.ts
```

## 🚀 Tecnologias Utilizadas
- **React 19** (Hooks, Context API, `lazy`/`Suspense`)
- **TypeScript**
- **React Hook Form**
- **Zod**
- **React Router**
- **CSS Modules + CSS Variables**
- **date-fns**
- **Vitest / Testing Library**
- **Vite**
- **LocalStorage**

---

## 📄 Licença

Este projeto está sob a licença **MIT**.  
Consulte o arquivo `LICENSE` para mais informações.
