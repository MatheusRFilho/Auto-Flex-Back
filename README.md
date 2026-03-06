# AutoFlex — Backend

## Pré-requisitos

- [Node.js](https://nodejs.org) v18+
- [Docker](https://www.docker.com) e Docker Compose

## Como executar

### 1. Clone o repositório e entre na pasta do backend

```bash
git clone <url-do-repositorio>
cd back
```

### 2. Copie o arquivo de variáveis de ambiente

```bash
cp .env.example .env
```

### 3. Suba o banco de dados PostgreSQL via Docker

```bash
docker-compose up -d
```

### 4. Instale as dependências

```bash
npm install
```

### 5. Inicie o servidor em modo desenvolvimento

```bash
npm run dev
```

A API estará disponível em `http://localhost:3000`.

As tabelas são criadas automaticamente na primeira execução (`synchronize: true`).

### 6. (Opcional) Popule o banco com dados iniciais

```bash
npm run migration:run
```

Isso insere produtos, matérias-primas e associações de exemplo em português.

Para desfazer:

```bash
npm run migration:revert
```

## Testes

```bash
npm test

npm run test:watch

npm run test:coverage
```

## Build para produção

```bash
npm run build
npm start
```

