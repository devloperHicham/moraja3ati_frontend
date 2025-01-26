describe('Students Route Tests', () => {
  it('displays the students table', function () {
    // Intercept the API call
    cy.intercept('GET', '**/api/students*').as('getStudents');

    // Visit the students page
    cy.visit('http://localhost:4200/students');

    // Check for the presence of the students table
    cy.get('#datatables', { timeout: 10000 })
      .should('exist')
      .and('be.visible');

    // Validate the table headers
    cy.get('#datatables thead tr th').should(($headers) => {
      expect($headers).to.have.length(7); // Update this value based on your table
    });
  });
});

