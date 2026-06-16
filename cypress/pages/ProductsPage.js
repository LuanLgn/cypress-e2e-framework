class ProductsPage {
  get tituloPagina() { return cy.get('.title'); }
  get listaProdutos() { return cy.get('.inventory_item'); }
  get filtroProdutos() { return cy.get('[data-test="product_sort_container"]'); }
  get badgeCarrinho() { return cy.get('.shopping_cart_badge'); }

  adicionarProdutoAoCarrinho(index = 0) {
    this.listaProdutos.eq(index).find('button').click();
  }

  filtrarPor(opcao) {
    this.filtroProdutos.select(opcao);
  }

  obterNomePrimeiroProduto() {
    return cy.get('.inventory_item_name').first();
  }
}

export default new ProductsPage();
