# Receitas API (demo in-memory)

API REST para gerenciar receitas culinárias, implementada com Express e armazenamento em memória.

Funcionalidades principais:
- Registrar e autenticar usuário (JWT)
- CRUD de receitas
- Buscar receitas por nome, ingrediente, categoria e tempo de preparo
- Cadastrar ingredientes em receitas
- Gerar lista de compras agregada
- Obter informações nutricionais (agregadas a partir de campos de ingrediente)
- Comentar e avaliar receitas

Como rodar

1. Instale dependências:

```powershell
npm install
```

2. Inicie o servidor em modo desenvolvimento:

```powershell
npm run dev
```

O servidor ficará disponível em http://localhost:3000 e a documentação Swagger em http://localhost:3000/docs

Endpoints (resumo)

- POST /api/auth/register - registrar usuário
- POST /api/auth/login - autenticar (retorna JWT)
- GET /api/auth/me/recipes - receitas criadas pelo usuário (Bearer token)
- GET /api/recipes - buscar/listar receitas
- POST /api/recipes - criar receita (Bearer token)
- GET /api/recipes/{id} - obter receita
- PUT /api/recipes/{id} - atualizar receita (autor)
- DELETE /api/recipes/{id} - deletar receita (autor)
- POST /api/recipes/{id}/ingredients - adicionar ingrediente
- GET /api/recipes/{id}/shopping-list - gerar lista de compras
- GET /api/recipes/{id}/nutrition - informações nutricionais agregadas
- POST /api/recipes/{id}/comments - adicionar comentário
- POST /api/recipes/{id}/ratings - adicionar avaliação (1-5)

Observações

- Este projeto é um demo e usa um banco em memória. Dados são perdidos ao reiniciar o servidor.
- Para autenticação, envie o header: Authorization: Bearer <token>
