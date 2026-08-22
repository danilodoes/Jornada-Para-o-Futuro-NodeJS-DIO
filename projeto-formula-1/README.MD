<div align="center">
  <h1>🏎️ Formula 1 Minimal API</h1>
  <p>Projeto de estudo focado no desenvolvimento backend com Node.js, TypeScript e Fastify.</p>
</div>

## Sobre o Projeto

Esta é uma API RESTful minimalista desenvolvida para aprofundar os estudos práticos backend. O projeto serve dados estáticos da Fórmula 1 (equipes e pilotos) por meio do Fastify.

## Tecnologias e Ferramentas

A aplicação foi construída com as seguintes tecnologias principais:

* **Node.js**
* **TypeScript**
* **Fastify**
* **@fastify/cors**
* **TSX**
* **TSUP**

## Endpoints da API

Por padrão, a API escuta na porta `3333`.

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/teams` | Retorna a lista de todas as equipes de F1 disponíveis. |
| `GET` | `/drivers` | Retorna a lista completa de pilotos. |
| `GET` | `/drivers/:id`| Retorna os detalhes de um piloto específico a partir do seu ID. |

## Como Executar o Projeto

Certifique-se de ter o **Node.js (v20+)** e o **NPM (v10+)** instalados em sua máquina.


```bash
# Depois de clonar o repositório, instale as dependências necessárias
$ npm install

# Inicie o servidor em modo de desenvolvimento (com recarregamento automático)
$ npm run start:watch
```

### Outros Scripts Disponíveis:

* `npm run start:dev`: Roda o servidor em modo de desenvolvimento carregando as variáveis de ambiente.
* `npm run dist`: Compila o código TypeScript para JavaScript puro, gerando a pasta `dist`.
* `npm run start:dist`: Compila o projeto e roda a versão de produção a partir da pasta `dist`.


## Créditos

Este projeto utiliza a estrutura desenvolvida pelo **Prof. Felipe Aguiar da DIO**. Agradecimentos ao professor pelos excelentes materiais e pela disponibilização do "Node Boilerplate - Blue Edition", que serviu de base arquitetural para este repositório.
