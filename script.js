function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function generateQR(nome, valor) {
  const container = document.getElementById("qr-display");
  container.innerHTML = "";
  new QRCode(container, {
    text: `Pagamento: ${nome} - R$${valor}`,
    width: 140,
    height: 140,
    colorDark: "#0052cc",
  });
}
// SLIDER SEGURO
const slides = document.querySelectorAll('.slide');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

// Mostra o primeiro slide ao carregar
showSlide(currentSlide);

nextBtn.addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

prevBtn.addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

// Auto slide a cada 5 segundos
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);

// Exemplo de profissionais simulados
const profissionais = [
  {nome: "Carlos", servico: "Limpeza", distancia: "1,2 km"},
  {nome: "Ana", servico: "Limpeza", distancia: "0,8 km"},
  {nome: "João", servico: "Elétrica", distancia: "1,5 km"},
  {nome: "Maria", servico: "Aulas", distancia: "0,5 km"},
  {nome: "Pedro", servico: "Encanamento", distancia: "2 km"},
  {nome: "Luiza", servico: "Jardinagem", distancia: "1 km"}
];

// Quando clicar em um card de serviço
const cards = document.querySelectorAll('.services .card');
cards.forEach(card => {
  card.addEventListener('click', () => {
    const servico = card.getAttribute('data-service');
    mostrarProfissionais(servico);
  });
});

function mostrarProfissionais(servico) {
  const proList = document.getElementById('pro-list');
  proList.innerHTML = ""; // limpa lista anterior

  const filtrados = profissionais.filter(p => p.servico === servico);

  if(filtrados.length === 0){
    proList.innerHTML = "<p>Nenhum profissional disponível perto de você.</p>";
    return;
  }

  filtrados.forEach(p => {
    const div = document.createElement('div');
    div.className = "pro-card";
    div.innerHTML = `
      <h3>${p.nome}</h3>
      <p>Serviço: ${p.servico}</p>
      <p>Distância: ${p.distancia}</p>
      <button class="btn-pay">Pagar e Abrir Chat</button>
    `;
    proList.appendChild(div);

    // Botão de pagamento + chat
    div.querySelector('.btn-pay').addEventListener('click', () => {
      alert(`Simulando pagamento para ${p.nome}...`);
      // Aqui você poderia gerar um QR code real
      document.getElementById('qr-display').innerHTML = ""; // limpa qr anterior
      generateQR(`Pagamento para ${p.nome}`, 100); // função QR existente
      alert(`Abrindo chat com ${p.nome}...`);
    });
  });
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    const servico = card.dataset.service;
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        // Usuário permitiu localização
        document.getElementById('loc-warning').style.display = 'none';
        const userLat = position.coords.latitude;
        const userLon = position.coords.longitude;
        mostrarProfissionais(servico, userLat, userLon);
      }, () => {
        alert("Permissão de localização negada. Ative a localização para ver profissionais próximos.");
      });
    } else {
      alert("Geolocalização não suportada neste navegador.");
    }
  });
});

// Redirecionar ao clicar no botão de QR
const btnQR = document.getElementById('btn-qr');
if (btnQR) {
  btnQR.addEventListener('click', () => {
    window.location.href = "download.html";
  });
}


