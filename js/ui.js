const qs = sel => document.querySelector(sel);
const qsa = sel => Array.from(document.querySelectorAll(sel));


function renderProducts(products, cart) {
const container = qs('#products-list');
container.innerHTML = '';
products.forEach(p => {
const el = document.createElement('div');
el.className = 'product';
el.innerHTML = `
<div><strong>${p.name}</strong></div>
<div class="small">Prix: €${p.price.toFixed(2)}</div>
<div>
<input type="number" min="1" value="1" data-product-id="${p.id}" class="qty-input" style="width:60px;margin-top:8px" />
</div>
<button data-add-id="${p.id}">Ajouter</button>
`;
container.appendChild(el);
});
}


function renderCart(cart) {
const list = qs('#cart-list');
const summary = qs('#cart-summary');
list.innerHTML = '';


if (cart.items.length === 0) {
list.innerHTML = '<div class="small">Le panier est vide.</div>';
summary.innerHTML = '';
return;
}


cart.items.forEach(item => {
const el = document.createElement('div');
el.className = 'cart-item';
el.innerHTML = `
<div><strong>${item.product.name}</strong></div>
<div class="small">Prix unitaire: €${item.product.price.toFixed(2)}</div>
<div>
<input type="number" min="0" value="${item.quantity}" data-qty-id="${item.product.id}" style="width:60px;margin-top:8px" />
</div>
<div class="small">Total: €${item.getTotalPrice().toFixed(2)}</div>
<button data-remove-id="${item.product.id}">Supprimer</button>
`;
list.appendChild(el);
});


summary.innerHTML = `
<div class="summary-line">Articles: ${cart.getTotalItems()}</div>
<div class="summary-line">Prix total: €${cart.getTotalPrice().toFixed(2)}</div>
<div style="margin-top:8px">
<button id="clear-cart">Vider le panier</button>
</div>
`;
}


window.renderProducts = renderProducts;
window.renderCart = renderCart;