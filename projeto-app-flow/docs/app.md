# Podcast Menager

### Descrição

App para centralizar episódios de podcasts separados por categoria

### Features

- Listar os espisódios podcasts em sessões de categorias
  - [tecnologia, fitness, negócios]
- Filtrar episódios por nome de porcast

## Como

#### Feature:

Listar os espisódios podcasts em sessões de categorias

### Como vou implementar:

GET: Retorna lista de episódios

Response:

```js
[
  {
    podcastName: "flow",
    episode: "PAULO MUZY + GUILHERME MUZY + PAULO DE TARSO MUZY - Flow #630",
    videoId: "mv2bCKAz4l0",
    cover: "https://i.ytimg.com/vi/mv2bCKAz4l0/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=mv2bCKAz4l0D",
    category: ["tecnologia", "fitness"],
  },

  {
    podcastName: "flow",
    episode: "TALLIS + ALFREDO + NARDON - Flow #605",
    videoId: "caCON_uLJjQ",
    cover: "https://i.ytimg.com/vi/caCON_uLJjQ/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=caCON_uLJjQ",
    category: ["negocios"],
  },
];
```

GET: retorna lista de episódios baseado em um parâmetro enviado pelo cliente do nome do podcast
