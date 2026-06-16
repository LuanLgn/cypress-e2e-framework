import LoginPage from '../pages/LoginPage';

describe('Cenários de Teste: Login', () => {
  beforeEach(() => {
    LoginPage.visitar();
  });

  it('Deve realizar login com sucesso usando um usuário válido', () => {
    cy.fixture('usuarios').then((user) => {
      LoginPage.preencherLogin(user.valid_user.username, user.valid_user.password);
      LoginPage.clicarLogin();
      cy.url().should('include', '/inventory.html');
      cy.get('.title').should('have.text', 'Products');
    });
  });

  it('Deve exibir mensagem de erro para usuário bloqueado', () => {
    cy.fixture('usuarios').then((user) => {
      LoginPage.preencherLogin(user.locked_user.username, user.locked_user.password);
      LoginPage.clicarLogin();
      LoginPage.mensagemErro.should('be.visible')
        .and('contain', 'Epic sadface: Sorry, this user has been locked out.');
    });
  });

  it('Deve exibir mensagem de erro para credenciais inválidas', () => {
    cy.fixture('usuarios').then((user) => {
      LoginPage.preencherLogin(user.invalid_user.username, user.invalid_user.password);
      LoginPage.clicarLogin();
      LoginPage.mensagemErro.should('be.visible')
        .and('contain', 'Epic sadface: Username and password do not match any user in this service');
    });
  });
});
