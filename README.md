# Desafio Técnico – Cypress - Auditeste / Odontoprev

Este projeto se trata de um desafio técnico da  **Auditeste / Odontoprev**, com foco em **automação de testes utilizando Cypress**.

---

## Objetivo

Esta automação tem como foco o site [Kabum](https://www.kabum.com.br/) que valida o **gerenciamento do carrinho de compras**: adicionar e remover produtos.

---

## Funcionalidade testada

**Feature:** Gerenciamento de Carrinho de Compras

### Cenário 1 – Efetuar uma compra

- ✅ Dado que o usuário está logado no marketplace  
- ✅ E o usuário está na página de um produto  
- ✅ Quando o usuário clica no botão "Adicionar ao Carrinho"  
- ✅ Então o produto é adicionado ao carrinho  
- ✅ E o usuário vê uma mensagem de confirmação "Produto adicionado ao carrinho"

### Cenário 2 – Remover do carrinho

- ✅ Dado que o usuário está na página do carrinho  
- ✅ Quando o usuário clica no botão "Remover" ao lado do produto  
- ✅ Então o produto é removido do carrinho  
- ✅ E o usuário vê uma mensagem de confirmação "Produto removido do carrinho"

---

## Tecnologias utilizadas

- [Cypress](https://www.cypress.io/)
- [Cypress Cucumber Preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor) (BDD com `.feature`)
- JavaScript
- Node.js

---
