const form = document.getElementById('form-item');
const input = document.getElementById('input-item');
const lista = document.getElementById('lista-itens');

// Carrega os itens salvos no LocalStorage ou inicia um array vazio
let itens = JSON.parse(localStorage.getItem('listaCompras')) || [];

// Salva a lista atualizada no LocalStorage
function salvarNoLocalStorage() {
    localStorage.setItem('listaCompras', JSON.stringify(itens));
}

// Renderiza os itens na tela
function renderizarLista() {
    lista.innerHTML = '';

    itens.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = item;

        const btnRemover = document.createElement('button');
        btnRemover.textContent = 'Remover';
        btnRemover.classList.add('btn-remover');
        
        btnRemover.addEventListener('click', () => {
            removerItem(index);
        });

        li.appendChild(btnRemover);
        lista.appendChild(li);
    });
}

// Adiciona um novo item
function adicionarItem(event) {
    event.preventDefault(); // Evita que a página recarregue ao enviar o form

    const novoItem = input.value.trim();

    if (novoItem !== '') {
        itens.push(novoItem);
        salvarNoLocalStorage();
        renderizarLista();
        input.value = '';
        input.focus();
    }
}

// Remove um item pelo índice
function removerItem(index) {
    itens.splice(index, 1);
    salvarNoLocalStorage();
    renderizarLista();
}

// Evento de envio do formulário
form.addEventListener('submit', adicionarItem);

// Exibe os itens assim que a página carrega
renderizarLista();
