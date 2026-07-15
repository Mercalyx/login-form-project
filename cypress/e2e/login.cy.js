describe('Login Formu E2E Testleri', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  const validEmail = 'erdem.guntay@wit.com.tr';
  const validPassword = 'Str0ng!Pass';

  it('a) Başarılı form doldurulduğunda submit edilebiliyor ve success sayfası açılıyor', () => {
    cy.get('#exampleEmail').type(validEmail);
    cy.get('#examplePassword').type(validPassword);
    cy.get('#terms').check();

    cy.get('[data-testid="login-button"]').should('not.be.disabled').click();

    cy.url().should('include', '/success');
    cy.get('[data-testid="success-page"]').should('be.visible');
  });

  describe('b) Hatalı durumlarda beklenen hata mesajları görünüyor ve buton disabled kalıyor', () => {
    it('email yanlış girildiğinde 1 hata mesajı ve doğru mesaj gösteriliyor, buton disabled', () => {
      cy.get('#exampleEmail').type('not-a-valid-email');
      cy.get('#examplePassword').type(validPassword);
      cy.get('#terms').check();

      cy.get('.invalid-feedback').should('have.length', 1);
      cy.get('.invalid-feedback').should(
        'contain.text',
        'Please enter a valid email address'
      );

      cy.get('[data-testid="login-button"]').should('be.disabled');
    });

    it('email ve password yanlış girildiğinde 2 hata mesajı gösteriliyor', () => {
      cy.get('#exampleEmail').type('not-a-valid-email');
      cy.get('#examplePassword').type('weak');
      cy.get('#terms').check();

      cy.get('.invalid-feedback').should('have.length', 2);
      cy.get('.invalid-feedback').should(
        'contain.text',
        'Password must be at least 8 characters'
      );

      cy.get('[data-testid="login-button"]').should('be.disabled');
    });

    it('email ve password doğru ama kurallar kabul edilmediğinde buton disabled kalıyor', () => {
      cy.get('#exampleEmail').type(validEmail);
      cy.get('#examplePassword').type(validPassword);
      // terms checkbox left unchecked intentionally

      cy.get('[data-testid="login-button"]').should('be.disabled');
    });
  });
});
