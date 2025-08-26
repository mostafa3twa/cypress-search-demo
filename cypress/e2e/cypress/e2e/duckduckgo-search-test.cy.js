describe('DuckDuckGo search tests', () => {
  beforeEach(() => {
    cy.visit('https://duckduckgo.com/');
  });

  context('لما المستخدم يبحث بكلمة الأهلي', () => {
        it('يكتب الأهلي ويعرض نتائج البحث', () => {
            cy.get('input[name="q"], textarea[name="q"]', { timeout: 10000 })
            .should('be.visible')
            .type('الأهلي{enter}', { delay: 50 });

            cy.url({ timeout: 10000 }).should('include', 'duckduckgo.com');
            cy.location('search').should('include', 'q=');

            cy.get('input[name="q"], textarea[name="q"]').should(($el) => {
            const val = $el.val()?.toString() || '';
            expect(val.replace('أ', 'ا')).to.contain('الاهلي');
            });

            // cy.get('#search, #rso', { timeout: 10000 }).should('exist');
            cy.get('a h3').contains(/الأهلي|Al Ahly/i).should('be.visible');
        });
    });

  context(' لما المستخدم يبحث بكلمة الأهلي و المحله', () => {
            it('يكتب الأهلي والمحلة ويعرض نتائج البحث', () => {
            cy.get('input[name="q"], textarea[name="q"]', { timeout: 10000 })
            .should('be.visible')
            .type('الأهلي والمحلة{enter}', { delay: 50 });

            cy.url({ timeout: 10000 }).should('include', 'duckduckgo.com');
            cy.location('search').should('include', 'q=');

            cy.get('input[name="q"], textarea[name="q"]').should(($el) => {
            const val = $el.val()?.toString() || '';
            expect(
            val.replace('أ', 'ا').replace('ة', 'ه')
            ).to.contain('الاهلي والمحله');
            });

            // cy.get('#search, #rso', { timeout: 10000 }).should('exist');
            cy.get('a h3').contains(/الأهلي|Al Ahly|المحلة/i).should('be.visible');
        });
   });
   // === هنا نضيف الاختبارات المتعمدة للفشل ===
  context('Intentional failures', () => {
    it('يفشل لأن العنصر مش موجود', () => {
      cy.get('#nonexistent-element', { timeout: 5000 }).should('exist');
    });

    it('يفشل لأن القيمة مختلفة', () => {
      cy.get('input[name="q"], textarea[name="q"]')
        .type('الأهلي', { delay: 50 })
        .should(($el) => {
          const val = $el.val()?.toString() || '';
          // ده متعمد عشان يشوف الفشل
          expect(val).to.contain('الزمالك');
        });
    });
  });

});
