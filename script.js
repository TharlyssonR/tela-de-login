

const form = document.querySelector("form");
const emailInput = document.querySelector("input[type='email']");
const senhaInput = document.querySelector("input[type='password']");
const mensagem =document.querySelector(".mensagem");
const esqueceuSenha = document.querySelector(".esqueci");


form.addEventListener("submit", function(event) {
    event.preventDefault();//impede de recarregar a página
    
    const email = emailInput.value
    const senha = senhaInput.value

    if(email === "" && senha === ""){
        mensagem.textContent = "Preencha seu email e senha!";
        mensagem.style.color = "red";

    }else if(email=== ""){
        mensagem.textContent = "Preencha seu email!";
        mensagem.style.color = "red";


    }else if(senha === ""){
        mensagem.textContent = "Preencha sua senha!";
         mensagem.style.color = "red";



    }else if (!email.includes("@")){
        mensagem.textContent = "Digite um email válido!";
        mensagem.style.color = "red";


    }else{
        mensagem.textContent = "Login realizado com sucesso, Muito bem!";
        mensagem.style.color = "green";

        emailInput.value = "";
        senhaInput.value = "";
    }

    
});

esqueceuSenha.addEventListener("click", function(event){
    event.preventDefault();

    if(emailInput.value === ""){
        mensagem.textContent = "Digite seu email para recuperar a sua senha.";
        mensagem.style.color = "orange";
    } else{
        mensagem.textContent = "Um link de recuperação foi enviado pro seu email."
        mensagem.style.color = "blue"
    }

}
);
