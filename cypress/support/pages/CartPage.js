class CartPage {
    
    navigateToProductPage(){
        cy.get('a.productLink',{ timeout: 10000 }).first()
        .should('be.visible')
        .click()
    }

    clickAddToCart(){
        cy.contains('button', 'ADICIONAR AO CARRINHO').should('be.visible')
        .click()
        .click({ force: true })
    }
    verifyProductAddedToCart(){
        cy.get('[aria-label="1 itens"]', { timeout: 10000 })
        .should('be.visible')
    }
    verifySuccessMessage(message){
        cy.contains('span', message, { timeout: 10000 })
        .should('be.visible')
    }
    navigateToCart(){
        cy.get('#linkCarrinhoHeader').click()
        cy.get('a.productLink',{ timeout: 10000 }).should('be.visible')
    }
    clickRemoveProductToCart(){
        cy.contains('span', 'Remover', {timeout:10000})
        .should('be.visible')
        .click({force: true})
    }
    removeProductToCart(){
        cy.contains('span', 'Sim', {timeout:10000})
        .should('be.visible')
        .click()
    }
    verifyCartIsEmpty(){
        cy.get('div.PageCart-styles__EmptyCart-sc-3a24aafe-3')
        .should('contain.text', 'O seu carrinho está vazio.')
    }

}

export default CartPage