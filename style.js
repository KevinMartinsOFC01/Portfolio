document.getElementById("whatsappForm").addEventListener("submit", function(e){
    e.preventDefault();
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    const texto = `Olá, meu nome é ${nome} (${email}) e gostaria de falar: ${mensagem}`;
    const url = `https://wa.me/5527999072280?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");
});
