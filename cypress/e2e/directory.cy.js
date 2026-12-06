import LoginPages from '../pages/LoginPages'
import DirectoryPages from '../pages/DirectoryPages'

describe('SC_002 - Melakukan Pencarian pada menu Directory', () => {
    const login = new LoginPages()

    it('TCD_001 - Menampilkan seluruh data karyawan tanpa filter pencarian', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/directory/employees**').as('directoryRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        cy.contains('span', 'Directory').click()
        cy.contains('button', 'Search').click()

        // ASSERTION
        cy.wait('@directoryRequest')
            .its('response.statusCode')
            .should('eq', 200)

        cy.url().should('include', '/directory/viewDirectory')
        cy.contains('button', 'Search').should('be.visible')
    })

    it('TCD_002 - Pencarian berdasarkan Employee Name', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'
        const employeeName = 'Ranga Akunuri'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/directory/employees**').as('directoryRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        cy.contains('span', 'Directory').click()

        cy.get('input[placeholder="Type for hints..."]').type(employeeName)
        cy.contains('button', 'Search').click()

        // ASSERTION
        cy.wait('@directoryRequest')
            .its('response.statusCode')
            .should('eq', 200)

        cy.contains(employeeName).should('be.visible')
    })

    it('TCD_003 - Pencarian berdasarkan Job Title', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'
        const jobTitle = 'QA Engineer'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/directory/employees**').as('directoryRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        cy.contains('span', 'Directory').click()

        cy.get('.oxd-select-text').eq(0).click()
        cy.contains('.oxd-select-option', jobTitle).click()

        cy.contains('button', 'Search').click()

        // ASSERTION
        cy.wait('@directoryRequest')
            .its('response.statusCode')
            .should('eq', 200)

        cy.url().should('include', '/directory/viewDirectory')
    })

    it('TCD_004 - Pencarian berdasarkan Location', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'
        const location = 'Texas R&D'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/directory/employees**').as('directoryRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        cy.contains('span', 'Directory').click()

        cy.get('.oxd-select-text').eq(1).click()
        cy.contains('.oxd-select-option', location).click()

        cy.contains('button', 'Search').click()

        // ASSERTION
        cy.wait('@directoryRequest')
            .its('response.statusCode')
            .should('eq', 200)

        cy.url().should('include', '/directory/viewDirectory')
    })

    it('TCD_005 - Pencarian menggunakan kombinasi seluruh filter', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'
        const employeeName = 'Russel Hamilton'
        const jobTitle = 'QA Engineer'
        const location = 'Texas R&D'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/directory/employees**').as('directoryRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        cy.contains('span', 'Directory').click()

        cy.get('input[placeholder="Type for hints..."]').type(employeeName)

        cy.get('.oxd-select-text').eq(0).click()
        cy.contains('.oxd-select-option', jobTitle).click()

        cy.get('.oxd-select-text').eq(1).click()
        cy.contains('.oxd-select-option', location).click()

        cy.contains('button', 'Search').click()

        // ASSERTION
        cy.wait('@directoryRequest')
            .its('response.statusCode')
            .should('eq', 200)

        cy.url().should('include', '/directory/viewDirectory')
    })

    it('TCD_006 - Reset seluruh filter pencarian', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'
        const employeeName = 'Ranga Akunuri'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/directory/employees**').as('directoryRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        cy.contains('span', 'Directory').click()

        cy.get('input[placeholder="Type for hints..."]').type(employeeName)
        cy.contains('button', 'Search').click()

        cy.wait('@directoryRequest')

        cy.contains('button', 'Reset').click()

        // ASSERTION
        cy.get('input[placeholder="Type for hints..."]')
            .should('have.value', '')

        cy.get('.oxd-select-text').eq(0)
            .should('contain', '-- Select --')

        cy.get('.oxd-select-text').eq(1)
            .should('contain', '-- Select --')
    })

    it('TCD_007 - Pencarian Job Title tanpa data karyawan', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'
        const jobTitle = 'Chief Executive Officer'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/directory/employees**').as('directoryRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        cy.contains('span', 'Directory').click()

        cy.get('.oxd-select-text').eq(0).click()
        cy.contains('.oxd-select-option', jobTitle).click()

        cy.contains('button', 'Search').click()

        // ASSERTION
        cy.wait('@directoryRequest')
            .its('response.statusCode')
            .should('eq', 200)

        cy.contains('No Records Found').should('be.visible')
    })
    
    it('TCD_008 - Klik nama karyawan untuk melihat detail', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'
        const employeeName = 'Ranga Akunuri'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/directory/employees**').as('directoryRequest')

        // ACTION
        login.visit()
        login.inputUsername(username)
        login.inputPassword(password)
        login.clickLogin()

        cy.contains('span', 'Directory').click()

        cy.get('input[placeholder="Type for hints..."]').type(employeeName)
        cy.contains('button', 'Search').click()

        cy.wait('@directoryRequest')

        // ASSERTION
        cy.contains(employeeName).should('be.visible')
        cy.contains(employeeName).click()

        cy.contains(employeeName).should('be.visible')
    })

})
