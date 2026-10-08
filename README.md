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