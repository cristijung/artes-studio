# 🎨 Escola de Artes - Monorepo - ArteStudio

Este repositório unificado abriga o ecossistema full-stack da nossa Escola de Artes, estruturado com **Backend (NestJS)** e **Frontend (Next.js)** em uma arquitetura de monorepo gerenciada via `npm workspaces`.

---

## 🛠️ Stack Tecnológica & Dependências

### 1. ⚙️ Backend (`/backend`)
Desenvolvido em **NestJS** com tipagem estrita em TypeScript, utilizando **Prisma ORM** para mapeamento relacional e banco de dados PostgreSQL.
- **Framework:** NestJS (`@nestjs/core`, `@nestjs/common`)
- **ORM / Banco de Dados:** Prisma (`@prisma/client`, `prisma`)
- **Comandos de Instalação:**
  ```bash
  cd backend
  npm install @prisma/client
  npm install -D prisma

  ---
  ```
  ### 2. 💻 Frontend (`/frontend`)

Desenvolvido em **Next.js** (utilizando o App Router), estilizado com **Tailwind CSS** e preparado para consumo de formulários e iconografia moderna.

* **Framework:** Next.js, React, React DOM
* **Estilização:** Tailwind CSS, PostCSS, Autoprefixer
* **Ícones:**
  * `lucide-react` (Ícones modernos e minimalistas)
  * `react-icons` (Biblioteca abrangente de ícones)
* **Formulários e Validação:**
  * `react-hook-form` (Gerenciamento de estado de formulários)
  * `zod` (Validação de schemas e tipos)
  * `@hookform/resolvers` (Integração do Zod com o React Hook Form)
* **Comandos de Instalação:**
  ```bash
  cd frontend
  npm install lucide-react react-icons react-hook-form zod @hookform/resolvers
  ```