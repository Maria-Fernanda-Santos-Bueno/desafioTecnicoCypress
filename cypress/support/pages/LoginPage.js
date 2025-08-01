  class LoginPage{
      
    login(email, password){
        cy.get('#linkLoginHeader').click()
        cy.get('[data-testid="login-input"]').should('be.visible').type(email)
        cy.get('[data-testid="password-input"]').should('be.visible').type(password)
        cy.get('[data-testid="login-submit-button"]').should('be.visible').click()
    } 

  }
  export default LoginPage