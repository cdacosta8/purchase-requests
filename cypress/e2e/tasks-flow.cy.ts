describe('Tasks E2E flow', () => {
  it('filters, opens a task, edits and saves', () => {
    cy.visit('/tasks');

    cy.get('input[placeholder="Title or requester..."]').type('Task #1');

    cy.contains('button', 'Edit').first().click();
    cy.get('mat-dialog-container').should('be.visible');

    cy.get('mat-select[formcontrolname="status"]').click();
    cy.get('.mat-mdc-select-panel mat-option').contains('Done').click();

    cy.get('mat-select[formcontrolname="priority"]').click();
    cy.get('.mat-mdc-select-panel mat-option').contains('High').click();

    cy.get('input[formcontrolname="title"]')
      .clear()
      .type('Task #1: Design login [Edited]');

    cy.contains('button', 'Save').click();

    cy.get('mat-dialog-container').should('not.exist');
    cy.contains('Task #1: Design login [Edited]').should('exist');
    cy.contains('Done').should('exist');
  });
});