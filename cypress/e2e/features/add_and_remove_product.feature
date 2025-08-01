Feature: Gerenciamento do carrinho de compras

Scenario: Adicionar e remover produto do carrinho com sucesso
    Given que o usuário está logado no marketplace 
    And o usuário está na página de um produto 
    When o usuário clica no botão "Adicionar ao Carrinho"
    Then o produto é adicionado ao carrinho 
    And o usuário vê uma mensagem de confirmação "Produto adicionado ao carrinho"

    Given que o usuário está na página do carrinho 
    And o usuário clica no botão "Remover" ao lado do produto 
    Then o produto é removido do carrinho 
    And o usuário vê uma mensagem de confirmação "Produto removido do carrinho" 