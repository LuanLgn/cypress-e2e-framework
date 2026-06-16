class LoginPage {
  // Elementos da página
  get campoUsuario() { return cy.get('[data-test="username"]'); }
  get campoSenha() { return cy.get('[data-test="password"]'); }
  get botaoLogin() { return cy.get('[data-test="login-button"]'); }
  get mensagemErro() { return cy.get('[data-test="error"]'); }

  // Ações
  visitar() {
    cy.visit('/');
  }

  preencherLogin(usuario, senha) {
    if (usuario) this.campoUsuario.type(usuario);
    if (senha) this.campoSenha.type(senha);
  }

  clicarLogin() {
    this.botaoLogin.click();
  }

  realizarLogin(usuario, senha) {
    this.visitar();
    this.preencherLogin(usuario, senha);
    this.clicarLogin();
  }
}

export default new LoginPage();
