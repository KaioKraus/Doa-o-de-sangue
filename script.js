document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const peso = document.getElementById("peso").value;
    const sangue = document.getElementById("sangue").value;
    const idade = document.getElementById("idade").value;
    const estado = document.getElementById("estado").value;
    const cidade = document.getElementById("cidade").value;

    if (nome.lenght < 3) return alert("Nome Invalido");
    if (!email.includes("@")) return alert ("Email Invalido");
    if (telefone.lenght < 10) return alert ("Numero invalido");
    if (isNaN(peso) || peso < 50) return alert ("Abaixo do peso ideal para doação");
    if (isNaN(idade) || idade < 16) return alert ("Você é muito novo para poder doar sangue");

    alert("Formualrio para doação de sangue enviado aguarde uma resposta pelo email.")
})