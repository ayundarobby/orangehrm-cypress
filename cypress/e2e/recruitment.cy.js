
import LoginPages from '../pages/LoginPages'

describe('SC_003 - Mencari Data Kandidat Terdaftar', () => {
    const login = new LoginPages()

    // FUNCTION UNTUK LOGIN DAN MEMBUKA HALAMAN CANDIDATES
    const openCandidates = () => {
        login.visit()
        login.inputUsername('Admin')
        login.inputPassword('admin123')
        login.clickLogin()

        cy.contains('span', 'Recruitment').click()
        cy.url().should('include', '/recruitment/viewCandidates')
    }

    it('TCR_001 - Menampilkan seluruh kandidat tanpa filter', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/recruitment/candidates**').as('candidateRequest')

        // ACTION
        openCandidates()

        // ASSERTION
        cy.wait('@candidateRequest').then(({ response }) => {
            expect(response.statusCode).to.eq(200)
            expect(response.body.data.length).to.be.greaterThan(0)
        })

        cy.get('.oxd-table-body').should('be.visible')
        cy.get('.oxd-table-row').should('have.length.greaterThan', 0)
    })

    it('TCR_002 - Mencari kandidat berdasarkan Vacancy', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/recruitment/candidates**').as('candidateRequest')

        // ACTION
        openCandidates()
        cy.wait('@candidateRequest')

         // CEK ISI KOLOM BARIS KANDIDAT PERTAMA
        cy.get('.oxd-table-body .oxd-table-row')
            .first()
            .find('.oxd-table-cell')
            .then(($cells) => {
            const cellTexts = [...$cells].map((cell, index) => {
                return `${index}: ${cell.innerText.trim()}`
            })

            cy.log('ISI KOLOM: ' + JSON.stringify(cellTexts))
            console.log('ISI KOLOM:', cellTexts)
        })

        // CEK PILIHAN DROPDOWN VACANCY
        cy.get('.oxd-select-text').eq(0).click()

        cy.get('.oxd-select-option').then(($options) => {
        const options = [...$options].map(option => option.innerText.trim())

        cy.log('PILIHAN VACANCY: ' + JSON.stringify(options))
        console.log('PILIHAN VACANCY:', options)
        })
    })

    it('TCR_003 - Mencari kandidat berdasarkan Hiring Manager dan Status', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/recruitment/candidates**').as('candidateRequest')

        // ACTION
        openCandidates()

        cy.wait('@candidateRequest')

        // Memilih Hiring Manager
        cy.get('.oxd-select-text').eq(1).click()
        cy.get('.oxd-select-option').not('.oxd-select-option:first').first().click()

        // Memilih Status
        cy.get('.oxd-select-text').eq(2).click()
        cy.get('.oxd-select-option').not('.oxd-select-option:first').first().click()

        cy.contains('button', 'Search').click()

        // ASSERTION
        cy.wait('@candidateRequest').then(({ response }) => {
            expect(response.statusCode).to.eq(200)
        })

        cy.get('.oxd-select-text').eq(1)
            .should('not.contain', '-- Select --')

        cy.get('.oxd-select-text').eq(2)
            .should('not.contain', '-- Select --')
    })

    it('TCR_004 - Mencari kandidat menggunakan Candidate Name', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/recruitment/candidates**').as('candidateRequest')

        // ACTION
        openCandidates()
        cy.wait('@candidateRequest')

        // CEK ISI SETIAP KOLOM PADA BARIS PERTAMA
        cy.get('.oxd-table-body .oxd-table-row')
            .first()
            .find('.oxd-table-cell')
            .then(($cells) => {
            const cellTexts = [...$cells].map((cell, index) => {
                return `${index}: ${cell.innerText.trim()}`
            })

        cy.log('DATA BARIS PERTAMA: ' + JSON.stringify(cellTexts))
        console.log('DATA BARIS PERTAMA:', cellTexts)
        })
    })

    it('TCR_005 - Mencari kandidat berdasarkan rentang Date of Application', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'
        const fromDate = '2024-01-06'
        const toDate = '2024-30-06'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/recruitment/candidates**').as('candidateRequest')

        // ACTION
        openCandidates()
        cy.wait('@candidateRequest')

        // Mengisi tanggal awal
        cy.get('.oxd-date-input input').eq(0)
            .clear()
            .type(fromDate)

        // Mengisi tanggal akhir
        cy.get('.oxd-date-input input').eq(1)
            .clear()
            .type(toDate)
        
         // Klik Search meskipun tertutup kalender
        cy.contains('button', 'Search').click({ force: true })

        // ASSERTION
        cy.wait('@candidateRequest').then(({ response }) => {
            expect(response.statusCode).to.eq(200)
        })

        cy.get('.oxd-date-input input').eq(0)
            .should('have.value', fromDate)

        cy.get('.oxd-date-input input').eq(1)
            .should('have.value', toDate)
    })

    it('TCR_006 - Mencari kandidat dengan kombinasi filter yang tidak memiliki hasil', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'
        const candidateName = 'ZZZ_NoCandidate_999'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/recruitment/candidates**').as('candidateRequest')

        // ACTION
        openCandidates()

        cy.wait('@candidateRequest')

        // Mengisi nama kandidat yang tidak terdaftar
        cy.get('input[placeholder="Type for hints..."]')
            .type(candidateName)

        // Memilih Vacancy
        cy.get('.oxd-select-text').eq(0).click()
        cy.get('.oxd-select-option').not('.oxd-select-option:first').first().click()

        cy.contains('button', 'Search').click()

        // ASSERTION
        cy.wait('@candidateRequest').then(({ response }) => {
            expect(response.statusCode).to.eq(200)
            expect(response.body.data).to.have.length(0)
        })
    })

    it('TCR_007 - Menghapus semua filter pencarian melalui Reset', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'
        const candidateName = 'ZZZ_NoCandidate_999'

        // INTERCEPT
        cy.intercept('GET', '**/api/v2/recruitment/candidates**').as('candidateRequest')

        // ACTION
        openCandidates()

        cy.wait('@candidateRequest')

        // Mengisi filter Candidate Name
        cy.get('input[placeholder="Type for hints..."]')
            .type(candidateName)

        // Memilih Vacancy
        cy.get('.oxd-select-text').eq(0).click()
        cy.get('.oxd-select-option').not('.oxd-select-option:first').first().click()

        cy.contains('button', 'Search').click()

        cy.wait('@candidateRequest')

        // Klik Reset
        cy.contains('button', 'Reset').click()

        // ASSERTION
        cy.get('input[placeholder="Type for hints..."]')
            .should('have.value', '')

        cy.get('.oxd-date-input input').each(($input) => {
            cy.wrap($input).should('have.value', '')
        })

        cy.get('.oxd-select-text').each(($select) => {
            cy.wrap($select).should('contain', '-- Select --')
        })
    })

    it('TCR_008 - Membuka formulir penambahan kandidat melalui Add', () => {
        // DATA
        const username = 'Admin'
        const password = 'admin123'

        // ACTION
        openCandidates()

        cy.contains('button', 'Add').click()

        // ASSERTION
        cy.url().should('include', '/recruitment/addCandidate')

        cy.contains('Add Candidate').should('be.visible')

        cy.get('input[name="firstName"]').should('be.visible')
        cy.get('input[name="lastName"]').should('be.visible')
    })
})
