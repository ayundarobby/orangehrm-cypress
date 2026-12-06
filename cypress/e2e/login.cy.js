import LoginPages from '../pages/LoginPages'

describe('SC_001 - Melakukan login website',() => {
    const login = new LoginPages()
    it ('TCL_001 - Login dengan username dan password yang benar', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'

         // INTERCEPT
         cy.intercept('POST','**/auth/validate').as('loginRequest')
 
        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        // ASSERTION
        cy.wait('@loginRequest')
            .its('response.statusCode')
            .should('eq', 302)
        cy.url(). should('include', '/dashboard')
        cy.contains('Dashboard').should('be.visible')
    })

    it('TCL_002 - Login dengan username salah', () => {
        // DATA
        const username = 'badut'
        const password = 'admin123'

         // INTERCEPT
         cy.intercept('POST','**/auth/validate').as('loginRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        // ASSERTION
        cy.wait('@loginRequest')
        cy.url().should('include', '/auth/login')
        cy.contains('Invalid credentials').should('be.visible')
    })

    it('TCL_003 - Login dengan password salah', () => {
        // DATA
        const username = 'Admin'
        const password = 'badut123'

         // INTERCEPT
         cy.intercept('POST','**/auth/validate').as('loginRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        // ASSERTION
        cy.wait('@loginRequest')
            .its('response.statusCode')
            .should('eq', 302)
       
        cy.url().should('include', '/auth/login')
        cy.contains('Invalid credentials').should('be.visible')
    })

    it('TCL_004 - Login dengan username dan password salah', () => {
        // DATA
        const username = 'Badut'
        const password = 'badut123'

         // INTERCEPT
         cy.intercept('POST','**/auth/validate').as('loginRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        // ASSERTION
        cy.wait('@loginRequest')
            .its('response.statusCode')
            .should('eq', 302)
       
        cy.url().should('include', '/auth/login')
        cy.contains('Invalid credentials').should('be.visible')
    })

    it('TCL_005 - Login dengan username benar tanpa password', () => {
        // DATA
        const username = 'Admin'

         // INTERCEPT
         cy.intercept('POST','**/auth/validate').as('loginRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.clickLogin()

        // ASSERTION
        cy.url().should('include', '/auth/login')
        cy.contains('span', 'Required').should('be.visible')
    })

    it('TCL_006 - Login dengan password benar tanpa username', () => {
        // DATA
        const password = 'admin123'

         // INTERCEPT
         cy.intercept('POST','**/auth/validate').as('loginRequest')

        // ACTION
        login.visit()
        login.inputPassword(password)
        login.clickLogin()

        // ASSERTION
        cy.url().should('include', '/auth/login')
        cy.contains('span', 'Required').should('be.visible')
    })

    it('TCL_007 - Login tanpa mengisi username dan password', () => {
        // DATA
        // Tidak ada username dan password

         // INTERCEPT
         cy.intercept('POST','**/auth/validate').as('loginRequest')

        // ACTION
        login.visit()
        login.clickLogin()

        // ASSERTION
        cy.url().should('include', '/auth/login')
        cy.get('input[name="username"]').should('be.visible')
        cy.get('input[name="password"]').should('be.visible')
    })

    it('TCL_008 - Klik Forgot your Password', () => {

        // ACTION
        login.visit()
        cy.contains('Forgot your password?').click()

        // ASSERTION
        cy.url().should('include', '/auth/requestPasswordResetCode')
        cy.contains('Reset Password').should('be.visible')
    })
})