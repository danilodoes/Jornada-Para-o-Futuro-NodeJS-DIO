# Shopee Cart - Node.js Study

Este é um projeto simples e direto de estudo em **Node.js**, com o objetivo de criar uma simulação de um carrinho de compras inspirado no modelo da Shopee. O sistema permite armazenar itens, calcular subtotais, manipular as quantidades e exibir o total da compra.

## Objetivo
Criar um carrinho de compras via terminal que armazene itens e faça o cálculo de sub-itens (subtotal) e do total geral do carrinho.

## Conceitos de Estudo Aplicados
Durante o desenvolvimento deste projeto, foram aplicados conceitos fundamentais de arquitetura e boas práticas em JavaScript/Node.js:

*   **Modularização:** O código foi dividido em módulos menores (`src/services/`), o que facilita a manutenção, a leitura e a escalabilidade do projeto. 
*   **Separação de Responsabilidades (Separation of Concerns):** Cada arquivo tem uma função clara e bem definida no sistema:
    *   `item.js`: Responsável exclusivamente pelas regras de negócio ligadas à criação de um item e o cálculo de seu subtotal.
    *   `cart.js`: Contém as regras e ações aplicáveis apenas ao carrinho (adicionar, diminuir quantidade, deletar item, calcular total).
    *   `index.js`: Atua como o ponto de entrada principal (entry point), sendo responsável apenas por orquestrar a lógica e chamar as funções dos serviços.
*   **ES Modules (ESM):** Utilização da sintaxe moderna de módulos do JavaScript (`import` e `export`), habilitada pela configuração `"type": "module"` no `package.json`.
*   **Factory Functions:** Uso de funções que retornam objetos formatados (`createItem`), incluindo métodos encapsulados.
*   **Manipulação de Arrays:** Aplicação de funções essenciais do JavaScript como `push`, `splice`, `findIndex`, `reduce` e `forEach` para gerenciar o estado e os itens do carrinho.
*   **Assincronismo:** Uso da sintaxe `async` e `await` para preparar o código para cenários do mundo real, onde operações no carrinho dependeriam de chamadas a bancos de dados ou APIs.


## Funcionalidades
*   **`createItem`**: Cria um novo item com cálculo dinâmico de subtotal.
*   **`addItem`**: Adiciona itens ao carrinho do usuário.
*   **`removeItem`**: Subtrai a quantidade de um item específico. Se chegar a 1 e for removido, o item sai do carrinho.
*   **`deleteItem`**: Deleta completamente um item do carrinho através do nome.
*   **`displayCart`**: Exibe no console o carrinho formatado e detalhado.
*   **`calculateTotal`**: Processa e exibe o valor final da compra.

## Como Executar

1. Certifique-se de ter o **Node.js** instalado na sua máquina.
2. Clone o repositório ou baixe os arquivos.
3. No seu terminal, navegue até a pasta raiz do projeto.
4. Para rodar o projeto com recarregamento automático (graças à flag `--watch` configurada no arquivo `package.json`), execute o comando:

npm start

## Créditos
Este projeto foi desenvolvido como objeto de estudo acompanhando as aulas do professor Felipe, da DIO, que preparou e guiou a construção e lógica deste desafio.