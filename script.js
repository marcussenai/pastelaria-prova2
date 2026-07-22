let carrinho = carregarCarrinho();

const cartItemsContainer = document.getElementById("cart-items");
const cartCountElement = document.getElementById("cart-count");
const cartTotalElement = document.getElementById("cart-total");
const carrinhoVazioMsg = document.getElementById("carrinho-vazio");
const btnFinalizar = document.getElementById("btn-finalizar");

function salvarCarrinho() {
  localStorage.setItem("carrinhoDeCompras", JSON.stringify(carrinho));
}

function carregarCarrinho() {
  const carrinhoSalvo = localStorage.getItem("carrinhoDeCompras");
  return carrinhoSalvo ? JSON.parse(carrinhoSalvo) : [];
}

document.addEventListener("DOMContentLoaded", () => {
  atualizarCarrinho();

  const botoesAdicionar = document.querySelectorAll(".btn-adicionar");

  botoesAdicionar.forEach((botao) => {
    botao.addEventListener("click", (e) => {
      const card = e.target.closest(".produto-card");

      const nome = card.querySelector("h3").innerText.replace(":", "").trim();
      const precoTexto = card.querySelector(".preco").innerText;
      const preco = parseFloat(precoTexto.replace("R$", "").replace(",", ".").trim());
      const imagem = card.querySelector("img").src;

      adicionarAoCarrinho(nome, preco, imagem);
    });
  });
});

function adicionarAoCarrinho(nome, preco, imagem) {
  const itemExistente = carrinho.find((item) => item.nome === nome);

  if (itemExistente) {
    itemExistente.quantidade++;
  } else {
    carrinho.push({
      nome,
      preco,
      imagem,
      quantidade: 1
    });
  }

  atualizarCarrinho();
  
  mostrarToast(`${nome} adicionado ao carrinho!`);
}

function alterarQuantidade(index, delta) {
  carrinho[index].quantidade += delta;

  if (carrinho[index].quantidade <= 0) {
    carrinho.splice(index, 1);
  }

  atualizarCarrinho();
}

function removerItem(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  cartItemsContainer.innerHTML = "";
  let totalValor = 0;
  let totalItens = 0;

  if (carrinho.length === 0) {
    carrinhoVazioMsg.style.display = "block";
    btnFinalizar.disabled = true;
  } else {
    carrinhoVazioMsg.style.display = "none";
    btnFinalizar.disabled = false;

    carrinho.forEach((item, index) => {
      const subtotal = item.preco * item.quantidade;
      totalValor += subtotal;
      totalItens += item.quantidade;

      const li = document.createElement("li");
      li.className = "list-group-item d-flex align-items-center justify-content-between px-0";

      li.innerHTML = `
        <div class="d-flex align-items-center gap-2">
          <img src="${item.imagem}" class="cart-item-img" alt="${item.nome}">
          <div>
            <h6 class="mb-0 fw-bold fs-6">${item.nome}</h6>
            <small class="text-muted">R$ ${item.preco.toFixed(2).replace('.', ',')}</small>
          </div>
        </div>

        <div class="d-flex align-items-center gap-2">
          <button onclick="alterarQuantidade(${index}, -1)" class="btn btn-outline-secondary btn-qtd">-</button>
          <span class="fw-bold px-1">${item.quantidade}</span>
          <button onclick="alterarQuantidade(${index}, 1)" class="btn btn-outline-secondary btn-qtd">+</button>
        </div>

        <div class="text-end">
          <div class="fw-bold fs-6">R$ ${subtotal.toFixed(2).replace('.', ',')}</div>
          <button onclick="removerItem(${index})" class="btn btn-sm text-danger p-0 border-0">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      `;

      cartItemsContainer.appendChild(li);
    });
  }

  cartCountElement.textContent = totalItens;
  cartTotalElement.textContent = `R$ ${totalValor.toFixed(2).replace('.', ',')}`;

  salvarCarrinho();
}

btnFinalizar.addEventListener("click", () => {
  alert("Pedido enviado para a cozinha com sucesso! 🥟");
  carrinho = [];
  atualizarCarrinho();

  const modalElement = document.getElementById("carrinhoModal");
  const modal = bootstrap.Modal.getInstance(modalElement);
  if (modal) {
    modal.hide();
  }
});

function mostrarToast(mensagem) {
  let container = document.getElementById('toast-container');

  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-custom';
  toast.innerHTML = `<i class="bi bi-check-circle-fill"></i> <span>${mensagem}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2500);
}