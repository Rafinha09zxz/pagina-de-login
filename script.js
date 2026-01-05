const loginForm = document.querySelector(".login form");
const cadastroForm = document.querySelector(".cadastro form");
const container = document.getElementById("container");

document.getElementById("registrar").addEventListener("click", () => {
    container.classList.add("active");
});

document.getElementById("entrar").addEventListener("click", () => {
    container.classList.remove("active");
});

function validarCampos(form, campos) {
    let valido = true;

    campos.forEach(({ input, tipo, compararCom }) => {
        const valor = input.value.trim();
        input.classList.remove("erro");
        const erroAntigo = input.parentNode.querySelector(".msg-erro");
        if (erroAntigo) erroAntigo.remove();

        if (!valor) {
            mostrarErro(input, "Preencha este campo.");
            valido = false;
            return;
        }

        if (tipo === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
            mostrarErro(input, "Digite um e-mail válido.");
            valido = false;
            return;
        }

        if (tipo === "password" && valor.length < 6) {
            mostrarErro(input, "A senha deve ter pelo menos 6 caracteres.");
            valido = false;
            return;
        }

        if (tipo === "confirmar" && valor !== compararCom.value) {
            mostrarErro(input, "As senhas não coincidem.");
            valido = false;
        }
    });

    return valido;
}

function mostrarErro(input, mensagem) {
    input.classList.add("erro");
    const msg = document.createElement("small");
    msg.classList.add("msg-erro");
    msg.textContent = mensagem;
    input.insertAdjacentElement("afterend", msg);
}

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const campos = [
        { input: loginForm.querySelector("input[type='email']"), tipo: "email" },
        { input: loginForm.querySelector("input[type='password']"), tipo: "password" },
    ];

    if (validarCampos(loginForm, campos)) {
        alert("✅ Login realizado com sucesso!");
        loginForm.reset();
    }
});

cadastroForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const senha = cadastroForm.querySelector("input[placeholder='Senha']");
    const confirmarSenha = cadastroForm.querySelector("input[name='confirmar']");

    const campos = [
        { input: cadastroForm.querySelector("input[placeholder='Nome']"), tipo: "text" },
        { input: cadastroForm.querySelector("input[type='email']"), tipo: "email" },
        { input: senha, tipo: "password" },
        { input: confirmarSenha, tipo: "confirmar", compararCom: senha },
    ];

    if (validarCampos(cadastroForm, campos)) {
        alert("🎉 Conta criada com sucesso!");
        cadastroForm.reset();
        container.classList.remove("active");
    }
});
