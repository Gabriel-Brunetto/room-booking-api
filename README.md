# Room Booking API

API REST para gerenciar salas, usuários e reservas de salas, construída com NestJS, TypeORM e SQLite.

## Funcionalidades

- Cadastro, consulta, atualização e remoção de salas.
- Cadastro e consulta de usuários por ID ou e-mail.
- Criação e gerenciamento de reservas.
- Verificação de capacidade da sala e conflito de horário ao criar uma reserva.

## Tecnologias

- Node.js e TypeScript
- NestJS
- TypeORM
- SQLite com `better-sqlite3`
- `class-validator` para validação dos dados

## Requisitos

- Node.js
- npm

## Instalação e execução

Instale as dependências:

```bash
npm install
```

Inicie a API em modo de desenvolvimento:

```bash
npm run start:dev
```

Por padrão, a API fica disponível em `http://localhost:3000`. Para usar outra porta:

```bash
PORT=3001 npm run start:dev
```

## Banco de dados

A aplicação usa SQLite e armazena os dados no arquivo `room_booking.sqlite`, na raiz do projeto. O TypeORM está configurado para sincronizar o schema das entidades automaticamente durante a inicialização.

## Endpoints

Todos os endpoints recebem e retornam JSON, exceto quando indicado. Os campos não definidos nos DTOs são removidos pela validação global.

### Salas

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `POST` | `/rooms` | Cria uma sala |
| `GET` | `/rooms/:id` | Busca uma sala pelo ID |
| `GET` | `/rooms?capacity=:capacity` | Busca salas com a capacidade informada |
| `PATCH` | `/rooms/:id` | Atualiza os campos enviados |
| `DELETE` | `/rooms/:id` | Remove uma sala |

Exemplo de criação:

```json
{
  "name": "Sala de reunião",
  "capacity": 8
}
```

### Usuários

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `POST` | `/users` | Cria um usuário |
| `GET` | `/users/:id` | Busca um usuário pelo ID |
| `GET` | `/users?email=:email` | Busca um usuário pelo e-mail |
| `PATCH` | `/users/:id` | Atualiza os campos enviados |
| `DELETE` | `/users/:id` | Remove um usuário |

Exemplo de criação:

```json
{
  "name": "Ana Silva",
  "email": "ana@example.com"
}
```

O e-mail deve ter um formato válido. O nome do usuário deve ser único.

### Reservas

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `POST` | `/booking` | Cria uma reserva |
| `GET` | `/booking` | Lista as reservas |
| `GET` | `/booking/:id` | Busca uma reserva pelo ID |
| `PATCH` | `/booking/:id` | Atualiza os campos enviados |
| `DELETE` | `/booking/:id` | Remove uma reserva |

Exemplo de criação:

```json
{
  "roomId": "1",
  "userId": "1",
  "startAt": "2026-12-28T10:00:00",
  "endAt": "2026-12-28T11:00:00",
  "attendeeCount": 4
}
```

`roomId` e `userId` devem corresponder a registros existentes. Os horários são enviados como strings; use o mesmo formato nos dois campos. Ao criar uma reserva, a API rejeita horários inválidos, quantidade de participantes menor ou igual a zero, quantidade acima da capacidade da sala e conflitos de horário para a mesma sala.

## Testes

```bash
# Testes unitários
npm test

# Testes end-to-end
npm run test:e2e

# Cobertura
npm run test:cov
```
