# Tech Museum - Back-end

API REST em Node.js e Express responsável pela autenticação, gerenciamento de acervo (galeria), publicações do blog, contatos, depoimentos e estatísticas do projeto Tech Museum.

## Requisitos e Versões Utilizadas

- Node.js: `24.13.0`
- npm: `11.17.0`
- MongoDB: `8.2.4` (64-bit)
- MongoDB Compass (opcional, para gerenciamento visual do banco): `1.52.0`

### Principais Dependências (`package.json`)

- `express`: `^5.2.1`
- `mongoose`: `^9.6.1`
- `bcryptjs`: `^3.0.3`
- `jsonwebtoken`: `^9.0.3`
- `dotenv`: `^17.4.2`
- `cors`: `^2.8.6`
- `express-rate-limit`: `^8.6.1`
- `multer`: `^2.2.0`
- `cloudinary`: `^1.41.3`
- `multer-storage-cloudinary`: `^4.0.0`

## Instalação

1. Clone o repositório e acesse a pasta do projeto:

```bash
git clone https://github.com/maycon-costa/tech-museum-backend.git
cd tech-museum-backend
```

2. Instale as dependências:

```bash
npm install
```

## Configuração

### 1. Banco de Dados (MongoDB)

Certifique-se de que o serviço do MongoDB (`8.2.4`) esteja instalado e em execução localmente antes de iniciar a API. No Windows, o serviço normalmente sobe automaticamente após a instalação, ou pode ser iniciado pelo Gerenciador de Serviços (`MongoDB Server`) ou pelo terminal.

### 2. Variáveis de Ambiente (`.env`)

Crie um arquivo `.env` na raiz do projeto (este arquivo está listado no `.gitignore` e não deve ser versionado) com as seguintes variáveis:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/tech-museum
JWT_SECRET=sua_chave_secreta_jwt
CLOUDINARY_CLOUD_NAME=seu_cloud_name
CLOUDINARY_API_KEY=sua_api_key
CLOUDINARY_API_SECRET=seu_api_secret
```

Descrição das variáveis:

- `PORT`: porta em que o servidor Express será iniciado (padrão `5000` caso não seja informada).
- `MONGO_URI`: string de conexão com o MongoDB local ou remoto.
- `JWT_SECRET`: chave usada para assinar e validar os tokens JWT de autenticação.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: credenciais da conta Cloudinary usadas para upload e armazenamento de imagens.

### 3. CORS

Por padrão, o `server.js` permite requisições vindas de:

- `http://localhost:5173`
- `http://127.0.0.1:5173`

Caso o front-end rode em outra origem ou porta, atualize a lista `origin` na configuração do `cors` em `server.js`.

## Execução

Para iniciar o servidor:

```bash
node server.js
```

Se tudo estiver configurado corretamente, o terminal exibirá:

```text
Servidor rodando na porta 5000
Conectado ao MongoDB com sucesso!
```

## Rotas da API

- `/api/auth` — registro, login e gerenciamento de usuários
- `/api/blog` — publicações do blog
- `/api/gallery` — itens da galeria/acervo
- `/api/contact` e `/api/contacts` — envio e gerenciamento de mensagens de contato
- `/api/stats` — estatísticas do museu
- `/api/testimonials` — depoimentos

### Limite de Requisições (Rate Limit)

- Rotas `/api`: máximo de 100 requisições a cada 15 minutos por IP.
- Rota `/api/auth/login`: máximo de 5 tentativas de login a cada 15 minutos por IP.

## Acesso Administrativo (`role: member`)

Novos usuários cadastrados pela rota `/api/auth/register` recebem automaticamente `role: "user"`. Para acessar funcionalidades administrativas no painel (como gerenciamento de usuários), o campo `role` do usuário precisa ser alterado para `"member"` diretamente no documento correspondente no MongoDB (via MongoDB Compass ou `mongosh`).

## Estrutura de Pastas

```text
├── middleware/    # Middlewares de autenticação, tratamento de erros e upload
├── models/        # Schemas do Mongoose
├── routes/        # Definição das rotas da API
├── server.js      # Ponto de entrada da aplicação
└── package.json
```
