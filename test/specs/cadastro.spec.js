import cadastroPage from '../pageobjects/cadastro.page.js'

describe('Funcionalidade: Cadastro', () => {

    // Abre o menu Login e troca para a aba Sign up antes de cada teste
    beforeEach(async () => {
        await cadastroPage.abrirMenu()
    })

    // Reinicia o app após cada teste para garantir isolamento
    afterEach(async () => {
        await browser.relaunchActiveApp()
    })

    it('Deve realizar cadastro com sucesso', async () => {
        // Dados válidos
        const email = `gus${Date.now()}@mail.com`
        const senha = '1234senha'
        // Preenche e envia
        await cadastroPage.preencherCadastro(email, senha)
        // Valida mensagem do alerta de sucesso
        expect(await cadastroPage.textoAlerta()).toEqual('You successfully signed up!')
    })

    it('Deve falhar ao cadastrar com email inválido', async () => {
        // Email inválido
        const emailInvalido = 'email@testecom'
        const senha = '1234senha'
        // Tenta cadastrar
        await cadastroPage.preencherCadastro(emailInvalido, senha)
        // Valida mensagem de erro exibida na tela
        await cadastroPage.mensagemErro('Please enter a valid email address')
    })

    it('Deve falhar ao cadastrar com senha inválida', async () => {
        // Senha curta
        const email = `gus${Date.now()}@mail.com`
        const senhaCurta = '123'
        // Tenta cadastrar
        await cadastroPage.preencherCadastro(email, senhaCurta)
        // Valida mensagem de erro exibida na tela
        await cadastroPage.mensagemErro('Please enter at least 8 characters')
    })

    it('Deve falhar ao cadastrar com confirmação diferente', async () => {
        // Confirmação diferente da senha
        const email = `gus${Date.now()}@mail.com`
        const senha = '1234senha'
        const confirmacaoDiferente = 'senhaDiferente'
        // Tenta cadastrar com confirmação divergente
        await cadastroPage.preencherCadastro(email, senha, confirmacaoDiferente)
        // Valida mensagem de erro exibida na tela
        await cadastroPage.mensagemErro('Please enter the same password')
    })
})
