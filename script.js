const form = document.querySelector("form");
const emailInput = document.querySelector("input[type='email']");
const senhaInput = document.querySelector("input[type='password']");
const mensagem = document.querySelector(".mensagem");
const esqueceuSenha = document.querySelector(".esqueci");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const email = emailInput.value;
    const senha = senhaInput.value;

    if(email === "" && senha === ""){
        mensagem.textContent = "Preencha seu email e senha!";
        mensagem.style.color = "red";

    } else if(email === ""){
        mensagem.textContent = "Preencha seu email!";
        mensagem.style.color = "red";

    } else if(senha === ""){
        mensagem.textContent = "Preencha sua senha!";
        mensagem.style.color = "red";

    } else if(!email.includes("@")){
        mensagem.textContent = "Digite um email válido!";
        mensagem.style.color = "red";

    } 
    else if(email === "admin@email.com" && senha === "123"){
        mensagem.textContent = "Login realizado com sucesso!";
        mensagem.style.color = "green";

        emailInput.value = "";
        senhaInput.value = "";
    } 
    
    else {
        mensagem.textContent = "Email ou senha incorretos!";
        mensagem.style.color = "red";
    }
});

esqueceuSenha.addEventListener("click", function(event){
    event.preventDefault();

    if(emailInput.value === ""){
        mensagem.textContent = "Digite seu email para recuperar a sua senha.";
        mensagem.style.color = "orange";
    } else {
        mensagem.textContent = "Um link de recuperação foi enviado pro seu email.";
        mensagem.style.color = "blue";
    }
});