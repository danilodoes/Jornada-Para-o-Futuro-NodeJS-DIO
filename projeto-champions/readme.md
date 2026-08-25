<div align="center">
  <h1>API Champions League</h1>
  <p>Uma API RESTful desenvolvida com Node.js e TypeScript para gerenciamento de clubes e jogadores.</p>
</div>

## Sobre o Projeto

Este projeto é uma API construída com **Express** para aprofundar os estudos em engenharia de software. Esta aplicação utiliza o padrão de arquitetura em camadas.

Ao dividir a aplicação em **Controllers** (gerenciamento de requisições e respostas), **Services** (regras de negócio) e **Repositories** (acesso a dados), o projeto demonstra na prática como escrever códigos mais limpos, manuteníveis e escaláveis.

## Estrutura do Projeto

Abaixo está o detalhamento da árvore de diretórios:

```text
└───src
    │   app.ts            # Configuração do Express e Middlewares
    │   routes.ts         # Definição das rotas e endpoints
    │   server.ts         # Entry point para inicialização do servidor
    │
    ├───controllers       # Camada de interface (Lida com o HTTP)
    │       clubs-controller.ts
    │       players-controller.ts
    │
    ├───data              # Persistência local (Mock/Arquivos JSON)
    │       clubs.json
    │
    ├───models            # Tipagens, interfaces e contratos de dados
    │       club-model.ts
    │       http-response-model.ts
    │       player-model.ts
    │       statistics-model.ts
    │
    ├───repositories      # Camada de manipulação dos dados
    │       clubs-repository.ts
    │       players-repository.ts
    │
    ├───services          # Camada contendo a lógica e regras de negócio
    │       clubs-service.ts
    │       players-service.ts
    │
    └───utils             # Helpers de auxílio (formatador de resposta HTTP)
            http-helper.ts
```

## Tecnologias

- Node.js
- TypeScript
- Express

## Como Instalar e Executar

Certifique-se de ter o **Node.js** e o **NPM** instalados.

```bash

# Após realizar o clone, entre no diretório do projeto
$ cd projeto-champions

# Instale as dependências listadas no package.json
$ npm install

# Inicie o servidor em modo watch (recarregamento automático)
$ npm run start:watch
```

### Outros Scripts

- `npm run start:dev`: Executa a aplicação lendo as configurações do arquivo `.env`.
- `npm run dist`: Realiza o build da aplicação, compilando a pasta `src` em arquivos JavaScript.
- `npm run start:dist`: Roda a aplicação no ambiente de "produção" a partir dos arquivos compilados.

## Créditos

Este repositório foi construído seguindo as aulas, a estrutura base e a orientação pedagógica do **Prof. Felipe Aguiar da DIO**. Agradeço profundamente pelos ensinamentos valiosos que guiaram o desenvolvimento desta API.
