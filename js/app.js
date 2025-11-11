(function(){
// créer quelques produits
const products = [
new Product(1, 'Pomme', 0.5),
new Product(2, 'Banane', 0.8),
new Product(3, 'Orange', 1.0),
new Product(4, 'Fromage', 3.5)
];


const cart = new ShoppingCart();


// rendu initial
renderProducts(products, cart);
renderCart(cart);


// délégation d'événements pour "Ajouter"
document.body.addEventListener('click', (e) => {
const addId = e.target.getAttribute('data-add-id');
if (addId) {
const input = document.querySelector(`input.qty-input[data-product-id="${addId}"]`);
const qty = Math.max(1, parseInt(input.value || '1', 10));
const product = products.find(p => String(p.id) === String(addId));
cart.addItem(product, qty);
renderCart(cart);
}


const removeId = e.target.getAttribute('data-remove-id');
if (removeId) {
cart.removeItem(Number(removeId));
renderCart(cart);
}


if (e.target.id === 'clear-cart') {
cart.clear();
renderCart(cart);
}
});


// délégation pour changements de quantités dans le panier
document.body.addEventListener('input', (e) => {
const qtyId = e.target.getAttribute('data-qty-id');
if (qtyId) {
const newQty = parseInt(e.target.value || '0', 10);
cart.updateQuantity(Number(qtyId), newQty);
renderCart(cart);
}
});


})();