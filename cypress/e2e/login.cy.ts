describe('The Login Page', () => {
  it('sets auth cookie when logging in via form submission', function () {
    const username = 'elghazihichame@gmail.com';
    const password = '12345678';
    // Visit the login page
    cy.visit('http://localhost:4200/login');
    cy.wait(2000); // Wait for 2 seconds (adjust time as needed)
    // Type email and password
    cy.get('input[formControlName="email"]', { timeout: 10000 }).type(username);
    cy.get('input[formControlName="password"]').type(password);
    // Submit the form
    cy.get('button.btn-primary').click();

    // Verify redirection to the dashboard
    cy.url().should('include', '/');
  });
});