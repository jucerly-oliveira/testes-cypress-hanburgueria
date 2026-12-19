describe('Marcos Lanches - Sistema de Comandas', () => {

  Cypress.on('uncaught:exception', () => {
    return false
  })

  beforeEach(() => {
    cy.clearAllLocalStorage()
    cy.clearAllSessionStorage()
    cy.visit('https://sistecomandas.vercel.app/#login', {
      headers: { 'Cache-Control': 'no-cache' }
    })
  })

  it('TC01: Login com sucesso', () => {
    // Preencher e-mail/usuário
    cy.xpath('(//input[not(@type="hidden") and not(@type="checkbox") and not(@type="radio")])[1]')
      .should('be.visible')
      .type('Marcoslanchess20@control')

    // Preencher senha
    cy.xpath('//input[@type="password"]')
      .should('be.visible')
      .type('marcoslanches162534', { log: false })

    // Clicar no botão "Entrar"
    cy.xpath('//button[contains(text(), "Entrar")]')
      .should('be.enabled')
      .click()

    cy.url().should('include', '#mesas')
  })

  it('TC02: Login com senha incorreta', () => {
    // Preencher e-mail/usuário
    cy.xpath('(//input[not(@type="hidden") and not(@type="checkbox") and not(@type="radio")])[1]')
      .should('be.visible')
      .type('Marcoslanchess20@control')

    // Preencher senha
    cy.xpath('//input[@type="password"]')
      .should('be.visible')
      .type('senhaerrada123')

    // Clicar no botão "Entrar"
    cy.xpath('//button[contains(text(), "Entrar")]')
      .should('be.enabled')
      .click()

    cy.xpath('//*[@id="lg-err"]')
      .should('be.visible')
      .and('have.text', 'Usuário ou senha incorretos')

    cy.url().should('include', '#login')
  })

  it('TC03: Compra com sucesso com pagamento via Pix', () => {
    // 1. Fazer Login com sucesso
    cy.xpath('(//input[not(@type="hidden") and not(@type="checkbox") and not(@type="radio")])[1]')
      .should('be.visible')
      .clear()
      .type('Marcoslanchess20@control')

    cy.xpath('//input[@type="password"]')
      .should('be.visible')
      .clear()
      .type('marcoslanches162534', { log: false })

    cy.xpath('//button[contains(normalize-space(.), "Entrar")]')
      .should('be.enabled')
      .click()

    cy.url().should('include', '#mesas')

    // 2. Clicar na primeira mesa livre
    cy.xpath('(//*[contains(@class, "tcard") and contains(@class, "is-free")])[1]', { timeout: 10000 })
      .should('be.visible')
      .click()

    // 3. Clicar no botão "+" do "Suco de Graviola"
    cy.xpath('//*[contains(normalize-space(.), "Suco de Graviola")]/following::button[contains(normalize-space(.), "+")]')
      .filter(':visible')
      .first()
      .should('be.visible')
      .click({ force: true })

    // 4. Reduz pageLoadTimeout para 1.5s para não esperar 60s pelo protocolo da impressora térmica
    Cypress.config('pageLoadTimeout', 1500)
    cy.on('fail', (err) => {
      if (err.message.includes('remote page to load')) {
        return false
      }
      throw err
    })

    cy.xpath('//button[@data-action="send-kitchen"]')
      .should('be.visible')
      .click()

    // Restaura o timeout normal (60s) para os passos seguintes
    cy.then(() => {
      Cypress.config('pageLoadTimeout', 60000)
    })

    // 5. Aguarda retorno para #mesas e abre a mesa ocupada (vai direto para a comanda #c-...)
    cy.url({ timeout: 15000 }).should('include', '#mesas')
    cy.xpath('(//*[contains(@class, "tcard") and not(contains(@class, "is-free"))])[1]', { timeout: 10000 })
      .should('be.visible')
      .click()

    cy.url({ timeout: 15000 }).should('include', '#c-')

    // 6. Clicar em Fechar / Pagar / Receber conta
    const fecharContaExpr =
      'contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÃÕÇ", "abcdefghijklmnopqrstuvwxyzáéíóúãõç"), "fechar") or ' +
      'contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÃÕÇ", "abcdefghijklmnopqrstuvwxyzáéíóúãõç"), "pagar") or ' +
      'contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÃÕÇ", "abcdefghijklmnopqrstuvwxyzáéíóúãõç"), "receber")'

    cy.xpath(`//button[${fecharContaExpr}]`)
      .filter(':visible')
      .first()
      .click()

    // 7. Selecionar forma de pagamento "Pix"
    const pixExpr =
      'contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÃÕÇ", "abcdefghijklmnopqrstuvwxyzáéíóúãõç"), "pix")'

    cy.xpath(`//*[${pixExpr}]`)
      .filter(':visible')
      .last()
      .should('be.visible')
      .click({ force: true })

    // 8. Confirmar pagamento / Fechar comanda
    const confirmarExpr =
      'contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÃÕÇ", "abcdefghijklmnopqrstuvwxyzáéíóúãõç"), "confirmar") or ' +
      'contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÃÕÇ", "abcdefghijklmnopqrstuvwxyzáéíóúãõç"), "finalizar") or ' +
      'contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÃÕÇ", "abcdefghijklmnopqrstuvwxyzáéíóúãõç"), "concluir") or ' +
      'contains(translate(normalize-space(.), "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÃÕÇ", "abcdefghijklmnopqrstuvwxyzáéíóúãõç"), "fechar")'

    cy.xpath(`//button[${confirmarExpr}]`)
      .filter(':visible')
      .first()
      .click()

    // 9. Validar retorno às mesas
    cy.url({ timeout: 20000 }).should('include', '#mesas')
  })

    it('TC04: Realizar logoff com sucesso através do perfil Gerente', () => {
    // 1. Fazer Login no sistema
    cy.xpath('(//input[not(@type="hidden") and not(@type="checkbox") and not(@type="radio")])[1]')
      .should('be.visible')
      .type('Marcoslanchess20@control')

    cy.xpath('//input[@type="password"]')
      .should('be.visible')
      .type('marcoslanches162534', { log: false })

    cy.xpath('//button[contains(text(), "Entrar")]')
      .should('be.enabled')
      .click()

    // Garante que entrou na tela de mesas e aguarda o carregamento inicial estabilizar
    cy.url().should('include', '#mesas')
    cy.xpath('(//*[contains(@class, "tcard")])[1]', { timeout: 10000 }).should('be.visible')

        // 2. Clicar no botão do operador no topo pelo atributo fixo data-action="switch-operator"
    // (Funciona independentemente do nome exibido no botão, como "Gerente" ou "GLEYCIANE")
    cy.xpath('//button[@data-action="switch-operator"]')
      .should('be.visible')
      .click()

    // 3. Clicar no botão vermelho "Sair" no modal de confirmação
    cy.xpath('//button[@data-sheet="ok" and normalize-space(text())="Sair"]', { timeout: 8000 })
      .should('be.visible')
      .click()


    // 4. Validar que voltou para a página de login
    cy.url().should('include', '#login')
    cy.xpath('//input[@type="password"]').should('be.visible')
  })

  it('TC05: Adicionar um novo empregado de mesa (garçom) com sucesso', () => {
    // 1. Fazer Login no sistema
    cy.xpath('(//input[not(@type="hidden") and not(@type="checkbox") and not(@type="radio")])[1]')
      .should('be.visible')
      .type('Marcoslanchess20@control')

    cy.xpath('//input[@type="password"]')
      .should('be.visible')
      .type('marcoslanches162534', { log: false })

    cy.xpath('//button[contains(text(), "Entrar")]')
      .should('be.enabled')
      .click()

    // Garante que entrou na tela de mesas
    cy.url().should('include', '#mesas')

    // 2. Muda a rota da página atual diretamente para "#gerente"
    cy.window().then((win) => {
      win.location.hash = '#gerente'
    })

    // 3. Clicar no separador "Equipe"
    cy.xpath('//button[@data-g="tab" and @data-v="equipe"]', { timeout: 10000 })
      .should('be.visible')
      .click()

    // 4. Preencher o campo "Nome"
    cy.xpath('//input[@id="g-nome"]')
      .should('be.visible')
      .type('jucerly oliveira dos santos')

    // 5. Gera um usuário único em cada teste para não dar erro 400
    const usuarioUnico = `j.santos${Date.now().toString().slice(-4)}`

    cy.xpath('//input[@id="g-user"]')
      .should('be.visible')
      .type(usuarioUnico)

    // 6. Preencher o campo "Senha (mínimo 6)" com "123456"
    cy.xpath('//input[@id="g-pass"]')
      .should('be.visible')
      .type('123456')

    // 7. Clicar no botão "Criar conta"
    cy.xpath('//button[@id="g-btn"]')
      .should('be.enabled')
      .click()

    // 8. Validação: Verifica a mensagem "Conta criada" no toast ou na tela
    cy.xpath('//*[@id="toast-root"]//*[contains(translate(., "CONTA CRIADA", "conta criada"), "conta criada")] | //*[contains(translate(., "CONTA CRIADA", "conta criada"), "conta criada")]', { timeout: 10000 })
      .should('be.visible')
  })

})
