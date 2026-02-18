class CadastroPage {

    // Seletores
    get menuLogin() { return $('~Login') }
    get tabSignUp() { return $('~button-sign-up-container') }
    get campoEmail() { return $('~input-email') }
    get campoSenha() { return $('~input-password') }
    get campoConfirmarSenha() { return $('~input-repeat-password') }
    get botaoSignUp() { return $('~button-SIGN UP') }
    // Alerta (sucesso)
    get tituloAlerta() { return $('id:android:id/alertTitle') }
    get mensagemAlerta() { return $('id:android:id/message') }
    get botaoOk() { return $('id:android:id/button1') }

    // Métodos / Ações

    async abrirMenu() {
        // Mesmo padrão do login
        await this.menuLogin.click()
        await this.tabSignUp.click()
    }

    async preencherCadastro(email, senha, confirmacao = senha) {
        // Um único método cobre: - sucesso (confirmacao = senha)/confirmação diferente (confirmacao diferente)
        await this.campoEmail.setValue(email)
        await this.campoSenha.setValue(senha)
        await this.campoConfirmarSenha.setValue(confirmacao)
        await this.botaoSignUp.click()
    }

    async textoAlerta() {
        // Mesmo padrão do loginPage.mensagemAlerta() feito em aula.
        await this.tituloAlerta.waitForDisplayed({ timeout: 5000 })
        const msg = await this.mensagemAlerta.getText()
        await this.botaoOk.click()
        return msg
    }

    async mensagemErro(texto) {
        // Mesmo padrão do loginPage.mensagemErro(texto) feito em aula.
        const elemento = $(`android=new UiSelector().text("${texto}")`)
        await expect(elemento).toBeDisplayed()
    }
}

export default new CadastroPage()


