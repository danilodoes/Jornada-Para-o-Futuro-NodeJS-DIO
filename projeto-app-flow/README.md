# Podcast Manager

## Descrição

Uma API desenvolvida em Node.js e TypeScript para centralizar e categorizar episódios de podcasts de vídeos. Este projeto foi construído exclusivamente para fins de estudo, com o objetivo de praticar o desenvolvimento backend em Node.js e TypeScript, implementando uma arquitetura em camadas sem a dependência de frameworks externos.

## Funcionalidades

- Listagem geral de episódios de podcasts organizados por categorias (tecnologia, fitness, negócios, etc.).
- Filtragem de episódios específicos baseada no nome do podcast.

## Estrutura do Projeto

A aplicação foi estruturada visando a separação de responsabilidades e escalabilidade:

- **Controllers**: Gerenciamento do fluxo de requisições e respostas HTTP.
- **Services**: Implementação das regras de negócio (listagem e filtragem de episódios).
- **Repositories**: Camada de acesso e manipulação da base de dados (utilizando arquivo JSON).
- **Models**: Definição de interfaces e contratos de transferência de dados (DTOs).
- **Routes**: Centralização e mapeamento das rotas da API.
- **Utils**: Utilitários padronizados, como Content-Types, métodos HTTP e Status Codes.

## Tecnologias

- **Node.js**: Ambiente de execução.
- **TypeScript**: Superset da linguagem JavaScript, garantindo tipagem estática.
- **TSX**: Ambiente de execução para desenvolvimento com carregamento de variáveis de ambiente.
- **TSUP**: Empacotador (bundler) focado em performance para o build de produção.

## Como Executar Localmente

1. Clone o repositório para sua máquina local.
2. Na raiz do projeto, instale as dependências:
   ```bash
   npm install
   ```
3. Crie um arquivo `.env` na raiz do projeto (necessário pelos scripts definidos).
4. Inicie o servidor em modo de desenvolvimento (com hot-reload):
   ```bash
   npm run start:watch
   ```
5. Para gerar o build de produção e rodá-lo:
   ```bash
   npm run start:dist
   ```

## Endpoints

### Listar todos os episódios

- **Método**: `GET`
- **Retorno**: Array contendo todos os episódios cadastrados, com suas respectivas categorias, capa e link do YouTube.

### Filtrar por Podcast

- **Método**: `GET`
- **Endpoint**: `api/podcasts?p={{podcastName}}`)
- **Retorno**: Array de episódios correspondentes ao parâmetro informado.

## Créditos e Referências

Este projeto de estudo tem como referência principal o material e a didática do professor **Felipe Aguiar**, da plataforma **DIO**.

O repositório original que inspirou a construção desta aplicação pode ser acessado no link: [node-ts-webapi-without-frameworks-podcast-menager](https://github.com/felipeAguiarCode/node-ts-webapi-without-frameworks-podcast-menager).
