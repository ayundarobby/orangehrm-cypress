class LoginPages{
    visit() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }
    inputUsername(username) {
        cy.get('input[name="username"'). type(username)
    }
    inputPassword(password) {
        cy.get('input[name="password"]'). type(password)
    }
    clickLogin(){
        cy.contains('button', 'Login').click()
    }
}
export default LoginPages 