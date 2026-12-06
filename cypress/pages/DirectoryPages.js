class DirectoryPages {
    visit() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }
    openDirectory(){
        cy.contains('span', 'Directory').click()
    }
    clickSearch(){
        cy.contains('button', 'seacrh').click()
    }
}
export default DirectoryPages