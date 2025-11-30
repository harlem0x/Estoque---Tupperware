/* --- CONSTANTE DE ARMAZENAMENTO --- */
const CHAVE_STORAGE = "estoqueTupperControl";

/* --- FUNÇÃO PRINCIPAL: ADICIONAR PRODUTO --- */
function adicionarProduto() {
  // 1. Pegar valores dos campos
  let nome = document.getElementById("produto").value;
  let qtd = document.getElementById("quantidade").value;
  let preco = document.getElementById("preco").value;

  // 2. Validação (RF03)
  if (nome === "" || qtd === "" || preco === "") {
    alert("Preencha todos os campos!");
    return;
  }

  // 3. Criar o objeto de produto
  let novoProduto = {
    nome: nome,
    qtd: parseInt(qtd),
    preco: parseFloat(preco).toFixed(2),
  };

  // 4. Inserir na tabela (DOM)
  inserirLinhaNaTabela(novoProduto);

  // 5. Salvar no LocalStorage (RNF04)
  salvarEstoque(novoProduto);

  // 6. Finalização
  limparCampos();
  atualizarTotal();
}

/* --- FUNÇÃO PARA INSERIR UMA LINHA NA TABELA (DOM) --- */
function inserirLinhaNaTabela(produto) {
  let tabela = document
    .getElementById("tabelaEstoque")
    .getElementsByTagName("tbody")[0];
  let novaLinha = tabela.insertRow();

  let celulaNome = novaLinha.insertCell(0);
  let celulaQtd = novaLinha.insertCell(1);
  let celulaPreco = novaLinha.insertCell(2);
  let celulaAcao = novaLinha.insertCell(3);

  // Preencher dados
  celulaNome.innerHTML = produto.nome;
  celulaQtd.innerHTML = produto.qtd;
  celulaPreco.innerHTML = `R$ ${produto.preco}`;

  // Botões de Ação (RF04, RF05)
  celulaAcao.innerHTML = `
        <button class="btn btn-warning btn-sm me-2" onclick="prepararEdicao(this)">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="removerProduto(this)">🗑️</button>
    `;
}

/* --- FUNÇÃO PARA CARREGAR ESTOQUE (ONLOAD) --- */
function carregarEstoque() {
  let dadosSalvos = localStorage.getItem(CHAVE_STORAGE);

  // Verifica se há dados salvos
  if (dadosSalvos) {
    let estoque = JSON.parse(dadosSalvos);

    // Insere cada produto salvo na tabela (DOM)
    estoque.forEach((produto) => {
      inserirLinhaNaTabela(produto);
    });

    atualizarTotal();
  }
}

/* --- FUNÇÃO PARA SALVAR O ESTOQUE NO LOCALSTORAGE --- */
function salvarEstoque() {
  let estoqueAtual = [];
  let tabela = document
    .getElementById("tabelaEstoque")
    .getElementsByTagName("tbody")[0];
  let linhas = tabela.rows;

  // Itera por cada linha da tabela (DOM) para recriar o array de objetos
  for (let i = 0; i < linhas.length; i++) {
    let precoTexto = linhas[i].cells[2].innerHTML;

    let produto = {
      nome: linhas[i].cells[0].innerHTML,
      qtd: parseInt(linhas[i].cells[1].innerHTML),
      // Remove 'R$ ' e garante que é um número
      preco: parseFloat(precoTexto.split(" ")[1]).toFixed(2),
    };
    estoqueAtual.push(produto);
  }

  // Salva o array de objetos em formato JSON no LocalStorage
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estoqueAtual));
}

/* --- FUNÇÃO REMOVER --- */
function removerProduto(botao) {
  if (confirm("Tem certeza que deseja excluir?")) {
    let linha = botao.parentNode.parentNode;
    linha.remove();

    salvarEstoque(); // SALVA NOVAMENTE APÓS REMOÇÃO
    atualizarTotal();
  }
}

/* --- FUNÇÃO EDITAR (Prepara para Edição) --- */
// Renomeei de 'editarProduto' para 'prepararEdicao' para evitar confusão com o 'adicionarProduto'
function prepararEdicao(botao) {
  let linha = botao.parentNode.parentNode;

  // 1. Pega os dados da tabela
  let nome = linha.cells[0].innerHTML;
  let qtd = linha.cells[1].innerHTML;
  let preco = linha.cells[2].innerHTML.split(" ")[1]; // Remove o R$

  // 2. Devolve para o formulário
  document.getElementById("produto").value = nome;
  document.getElementById("quantidade").value = qtd;
  document.getElementById("preco").value = preco;

  // 3. Remove a linha antiga
  linha.remove();

  // 4. Salva o estoque (sem a linha removida)
  salvarEstoque();

  // 5. Atualiza o total momentaneamente (antes do novo item ser salvo)
  atualizarTotal();
  document.getElementById("produto").focus();
}

/* --- FUNÇÕES AUXILIARES (Sem mudanças de lógica) --- */

function limparCampos() {
  document.getElementById("produto").value = "";
  document.getElementById("quantidade").value = "";
  document.getElementById("preco").value = "";
  document.getElementById("produto").focus();
}

function gerarPDF() {
  window.print();
}

function atualizarTotal() {
  let tabela = document
    .getElementById("tabelaEstoque")
    .getElementsByTagName("tbody")[0];
  let linhas = tabela.rows;
  let totalGeral = 0;

  for (let i = 0; i < linhas.length; i++) {
    let qtd = parseInt(linhas[i].cells[1].innerHTML);
    let precoTexto = linhas[i].cells[2].innerHTML;
    let preco = parseFloat(precoTexto.split(" ")[1]);

    totalGeral += qtd * preco;
  }

  document.getElementById("valorTotal").innerHTML = `R$ ${totalGeral.toFixed(
    2
  )}`;
}

// INICIALIZAÇÃO: Chama a função para carregar os dados salvos quando a página termina de carregar
window.onload = carregarEstoque;
