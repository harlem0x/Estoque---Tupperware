
---

# 🧺 Bem-vindo ao **Estoque Tupperware** – Seu Controle de Produtos Simplificado

## Por que usar o Estoque Tupperware?

* **Gerenciamento de Estoque Fácil**: Adicione, edite e remova produtos rapidamente
* **Cálculo Automático**: O valor total do estoque é atualizado em tempo real
* **Salvamento Automático**: Dados guardados no *LocalStorage* (não perde nada ao fechar o navegador)
* **Geração de PDF**: Exporte seu catálogo com um clique
* **Interface Moderna**: Layout bonito com Bootstrap e ícones profissionalizados
* **100% Offline**: Funciona mesmo sem internet

---

## Começando com o Estoque Tupperware

Basta abrir o arquivo **index.html** no navegador para começar a usar!

```javascript
console.log("Sistema de Estoque Tupperware iniciado com sucesso!");
```

> Gerenciar estoque nunca foi tão rápido e simples.

---

### Exemplos de Ações Disponíveis

1. Adicionar produto
2. Editar produto já existente
3. Excluir produto
4. Gerar PDF do estoque
5. Visualizar total atualizado automaticamente

* Interface limpa e intuitiva
* Botões com ícones profissionais
* Impressão otimizada com CSS especial

---

### Exemplo da Estrutura da Tabela

| Campo          | Exemplo     | Descrição               |
| -------------- | ----------- | ----------------------- |
| Produto        | Garrafa Eco | Nome do item no estoque |
| Quantidade     | 5           | Quantidade disponível   |
| Preço Unitário | R$ 29,90    | Valor de cada unidade   |
| Ações          | ✏️ 🗑️      | Editar ou remover item  |

---

### Código Exemplo: Adicionando um Produto

```javascript
function adicionarProduto() {
  let nome = document.getElementById("produto").value;
  let qtd = document.getElementById("quantidade").value;
  let preco = document.getElementById("preco").value;

  if (nome === "" || qtd === "" || preco === "") {
    alert("Preencha todos os campos!");
    return;
  }

  let novoProduto = {
    nome: nome,
    qtd: parseInt(qtd),
    preco: parseFloat(preco).toFixed(2),
  };

  inserirLinhaNaTabela(novoProduto);
  salvarEstoque();
  limparCampos();
  atualizarTotal();
}
```

---

