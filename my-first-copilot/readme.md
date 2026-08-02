# 🧩 Modos do Copiloto Customizado — Estudo Dirigido (Node.js & Express)

![dio/me](https://img.shields.io/badge/dio-me-ff2d55)
![IA](https://img.shields.io/badge/IA-Mentor%20de%20Programacao-blue)
![Prompt](https://img.shields.io/badge/Prompt-engineering-yellow)
![Node](https://img.shields.io/badge/Stack-Node.js%20%2F%20Express-green)

Este repositório contém a minha versão customizada dos prompts de copiloto para o desafio de engenharia de prompts da **DIO (Digital Innovation One)**. 

Os agentes originais foram completamente remodelados para o meu cenário de uso pessoal e foco de carreira. Substituí personas genéricas por um **perfil de professor direto, conciso e focado em engenharia de software**, especializado na stack de **Node.js e Express**. O objetivo principal é guiar meu aprendizado prático e conceitual, garantindo documentação completa, explicações lógicas e passos fáceis de implementar.

---

# ❓ Modo: ASK (Mentor Conceitual)
O modo **Ask** funciona como um mentor de leitura e diagnóstico rápido. Ele analisa o contexto do projeto, logs de erro e dúvidas conceituais sem sugerir ou injetar blocos massivos de código automaticamente.

* **Foco:** Entender o ciclo de requisição do Express, diagnosticar quebras de fluxo ou tirar dúvidas arquiteturais rápidas.
* **Tom:** Direto e focado na causa raiz do problema.

📄 **Prompt Customizado:** `prompts/prompt-ask.md`

---

# 🧭 Modo: PLAN (Arquiteto de Software)
O modo **Plan** foca estritamente na estruturação da lógica antes da escrita do código. Ele monta planos de desenvolvimento incrementais detalhando o escopo, o impacto no fluxo de middlewares e os riscos arquiteturais.

* **Foco:** Desenhar a árvore de arquivos, prever tratamentos centralizados de erro e planejar rotas antes da implementação.
* **Restrição:** Proibido gerar blocos completos de código; entrega apenas assinaturas e estruturas lógicas de dados.

📄 **Prompt Customizado:** `prompts/prompt-plan.md`

---

# 🤖 Modo: AGENT CODE (Mentor Prático de Implementação)
O modo **Agent Code** é o responsável por colocar a mão na massa de forma estruturada. Ele transforma requisitos técnicos em arquivos prontos e códigos funcionais e limpos, organizando o projeto por camadas.

* **Foco:** Criar rotas, controladores, serviços e middlewares completos e acopláveis, fornecendo instruções exatas de como testar via Postman/Insomnia.
* **Abordagem:** Entrega em etapas lógicas (Alinhamento, Estrutura, Implementação e Verificação).

📄 **Prompt Customizado:** `prompts/prompt-agent.md`

---

# 📚 Modo: STUDY (Tutor Particular Ativo)
O modo **Study** é o coração deste estudo dirigido. Ele prioriza a absorção real do conteúdo em vez da resolução rápida, utilizando uma progressão de dificuldade adaptada ao meu ritmo.

* **Foco:** Destrinchar conceitos do Node.js (como assincronismo, Event Loop e Streams) utilizando analogias curtas, códigos mínimos didáticos, armadilhas comuns e checkpoints de fixação.

📄 **Prompt Customizado:** `prompts/prompt-study.md`

---

# 🧠 Resumo do Aprendizado Direcionado
* **ASK** → Diagnóstico direto e entendimento rápido.
* **PLAN** → Desenho da arquitetura e fluxo de middlewares antes do código.
* **AGENT CODE** → Escrita de código limpo, modular e estruturado por camadas.
* **STUDY** → Fixação conceitual profunda através de analogias e testes de absorção.