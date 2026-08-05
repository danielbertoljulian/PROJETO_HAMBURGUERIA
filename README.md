# Burger MVP - Sistema de Gestão para Hamburgueria

Sistema web simples para uma hamburgueria controlar compras, fornecedores, estoque, validade, fichas técnicas, custos, cardápio e pedidos enviados pelo WhatsApp.

## Stack Tecnológica

- **Frontend**: Next.js 14 + React + TypeScript
- **Estilização**: Tailwind CSS
- **Banco de Dados**: PostgreSQL (Supabase)
- **ORM**: Drizzle ORM
- **Autenticação**: Supabase Auth
- **Deploy**: Vercel

## Funcionalidades do MVP

### Módulo 1: Insumos e Fornecedores
- Cadastro de insumos com unidades de medida (unidade, grama, mililitro)
- Cadastro de fornecedores vinculados aos insumos
- Preço normalizado por unidade-base

### Módulo 2: Notas Fiscais e Estoque
- Upload de XML, PDF ou imagem de notas fiscais
- Extração de dados com IA (OpenAI Vision)
- Conferência obrigatória antes da entrada no estoque
- Controle de lotes e validade (FEFO)

### Módulo 3: Produtos e Fichas Técnicas
- Cardápio com categorias e produtos
- Ficha técnica com ingredientes e quantidades
- Cálculo automático de custo, margem e food cost

### Módulo 4: Pedidos e WhatsApp
- Cardápio digital responsivo
- Carrinho com adicionais e observações
- Entrega ou retirada
- Geração de pedido e mensagem para WhatsApp
- Confirmação baixa o estoque automaticamente

### Módulo 5: Painel e Relatórios
- Vendas do dia/semana/mês
- Produtos mais vendidos
- Custo estimado e lucro bruto
- Alertas de estoque baixo e validade

## Perfis de Acesso

| Perfil | Acesso |
|--------|--------|
| Proprietário | Todo o sistema, custos, margens, relatórios e configurações |
| Atendente/Caixa | Pedidos, clientes, comandas, pagamentos e status |
| Cozinha | Fila de produção e alteração dos status de preparo |

## Instalação

```bash
# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env.local

# Configurar variáveis de ambiente no .env.local

# Rodar migrações do banco
npm run db:push

# Iniciar servidor de desenvolvimento
npm run dev
```

## Estrutura do Projeto

```
src/
├── app/                 # Rotas e páginas Next.js
│   ├── admin/           # Painel administrativo
│   ├── api/             # API endpoints
│   ├── cozinha/         # Painel da cozinha
│   └── menu/            # Cardápio público
├── components/          # Componentes React reutilizáveis
├── lib/                 # Utilitários e configurações
│   ├── calculations.ts  # Cálculos de custo e margem
│   ├── db.ts            # Conexão com banco de dados
│   ├── schema.ts        # Schema do Drizzle ORM
│   ├── supabase.ts      # Cliente Supabase
│   └── utils.ts         # Funções utilitárias
└── types/               # Tipos TypeScript
```

## Variáveis de Ambiente

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# OpenAI (para OCR de notas fiscais)
OPENAI_API_KEY=your-openai-api-key

# URL base da aplicação
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Regras Críticas

1. Toda alteração de estoque deve gerar uma movimentação
2. Nota fiscal confirmada não pode ser confirmada novamente
3. Pedidos cancelados devem estornar as movimentações correspondentes
4. Produto sem ficha técnica aprovada não pode gerar baixa automática
5. Quantidades devem ser convertidas para unidade-base
6. Valores monetários usam decimal, nunca ponto flutuante
7. Exclusões operacionais são lógicas para preservar histórico

## Status do Desenvolvimento

- [x] Estrutura do projeto e configurações
- [x] Schema do banco de dados
- [x] Página inicial
- [ ] Autenticação e autorização
- [ ] CRUD de insumos e fornecedores
- [ ] Upload e processamento de notas fiscais
- [ ] Gestão de estoque e lotes
- [ ] Cardápio e fichas técnicas
- [ ] Pedidos e integração WhatsApp
- [ ] Painel e relatórios

## Licença

MIT
