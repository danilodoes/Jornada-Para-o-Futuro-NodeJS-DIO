# CLI Toolkit: Gerador de Senhas e QR Code

## Sobre o Projeto
Este é um projeto de estudos desenvolvido com o objetivo de consolidar conceitos fundamentais do Node.js. A aplicação é executada via linha de comando (CLI) e fornece ferramentas úteis: um gerador de senhas altamente customizável e um gerador de QR Codes.

Como se trata de uma aplicação sem interface gráfica, o foco foi enriquecer a experiência do usuário (UX) no terminal utilizando pacotes da comunidade para leitura de inputs e estilização visual das saídas.

## Objetivos de Aprendizado e Conceitos Aplicados
Este projeto serviu como documentação prática e ambiente de estudos para os seguintes conceitos:

*   **Modularização via ESM:** Utilização do padrão ECMAScript Modules (`import`/`export`) através da configuração `"type": "module"` no `package.json`, gerenciando a dependência entre os arquivos de forma moderna.
*   **Variáveis de Ambiente:** Uso do recurso nativo do Node.js (flag `--env-file=.env`) para injetar configurações no sistema (`process.env`), como tamanho da senha e regras de caracteres permitidos, sem a necessidade de dependências externas como o `dotenv`.
*   **Arquitetura e Separação de Responsabilidades (Clean Architecture):** Organização de diretórios simulando um projeto real em operação:
    *   `src/index.js`: Ponto de entrada (Entry point).
    *   `prompts-schema/`: Centraliza as regras de validação e textos do menu.
    *   `services/`: Isola a regra de negócio de cada domínio (`password` e `qr-code`).
    *   `utils/`: Funções auxiliares e lógicas reaproveitáveis.
*   **Integração com Pacotes NPM (Comunidade):**
    *   `chalk`: Responsável por colorir e formatar os textos no terminal.
    *   `prompt`: Utilizado para interagir com o usuário, coletando e validando (via Regex) as escolhas nos menus.
    *   `qrcode-terminal`: Para renderizar a imagem do QR Code em texto diretamente na tela do console.
*   **Assincronismo:** Implementação massiva de funções assíncronas (`async/await`) e IIFEs (Immediately Invoked Function Expressions).

## Árvore de Arquivos

```text
└───src
    │   index.js
    │   
    ├───prompts-schema
    │       schema-main.js
    │       schema-qrcode.js
    │       
    └───services
        ├───password
        │   │   create.js
        │   │   handle.js
        │   │   
        │   └───utils
        │           permitted-characters.js
        │           
        └───qr-code
                create.js
                handle.js
```

## Como Executar o Projeto

### Pré-requisitos
*   **Node.js**: É obrigatório possuir uma versão que suporte a flag `--env-file` de forma nativa (versão 20.6.0 ou superior).

### Passo a Passo

1. Clone o repositório para a sua máquina.
2. Instale as dependências executando o comando na raiz do projeto:
   ```bash
   npm install
   ```
3. Inicie o projeto utilizando o script configurado:
   ```bash
   npm start
   ```

## 🎓 Créditos e Agradecimentos

Este é um "projeto cópia" que serviu como estudo e documentação de conceitos técnicos aplicados na prática. 
O projeto faz parte de um Bootcamp oferecido pela **[DIO (Digital Innovation One)](https://www.dio.me/)**, e todo o escopo, arquitetura, conceitos e material base ensinados em aula foram elaborados pelo **Professor Felipe**.