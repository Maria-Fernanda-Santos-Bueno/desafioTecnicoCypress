    import {Given, When, Then} from "@badeball/cypress-cucumber-preprocessor"
    import CartPage from "../pages/CartPage"
    import LoginPage from "../pages/LoginPage"

    const cartPage = new CartPage()
    const loginPage = new LoginPage()

    Given('que o usuário está logado no marketplace', () => {
        cy.visit('/')
        loginPage.login('buenof980@gmail.com', 'Teste123')
    })
    Given('o usuário está na página de um produto', () => {
        cartPage.navigateToProductPage()
    })
    When('o usuário clica no botão "Adicionar ao Carrinho"', () => {
        cartPage.clickAddToCart()
    })
    Then ('o produto é adicionado ao carrinho', () =>{
        cartPage.verifyProductAddedToCart()
    })
    Then ('o usuário vê uma mensagem de confirmação "Produto adicionado ao carrinho"', () => {
        cartPage.verifySuccessMessage('Produto adicionado com sucesso no carrinho')
    })
    Given ('que o usuário está na página do carrinho', () => {
        cartPage.navigateToCart()
    })
    Given ('o usuário clica no botão "Remover" ao lado do produto', () => {
        cartPage.clickRemoveProductToCart()
    })
    Then ('o produto é removido do carrinho', () => {
        cartPage.removeProductToCart()
    })
    Then ('o usuário vê uma mensagem de confirmação "Produto removido do carrinho"', () => {
        cartPage.verifyCartIsEmpty()
    })