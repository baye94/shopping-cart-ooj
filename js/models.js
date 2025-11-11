class Product {
constructor(id, name, price) {
this.id = id;
this.name = name;
this.price = price;
}
}


class ShoppingCartItem {
constructor(product, quantity = 1) {
this.product = product;
this.quantity = quantity;
}


getTotalPrice() {
return this.product.price * this.quantity;
}
}


class ShoppingCart {
constructor() {
this.items = [];
}


addItem(product, quantity = 1) {
const found = this.items.find(i => i.product.id === product.id);
if (found) {
found.quantity += quantity;
} else {
this.items.push(new ShoppingCartItem(product, quantity));
}
}


removeItem(productId) {
this.items = this.items.filter(i => i.product.id !== productId);
}


updateQuantity(productId, quantity) {
const found = this.items.find(i => i.product.id === productId);
if (found) {
found.quantity = quantity;
if (found.quantity <= 0) this.removeItem(productId);
}
}


getTotalItems() {
return this.items.reduce((s, i) => s + i.quantity, 0);
}


getTotalPrice() {
return this.items.reduce((s, i) => s + i.getTotalPrice(), 0);
}


clear() { this.items = []; }
}


// exporter dans l'espace global pour usage simple
window.Product = Product;
window.ShoppingCart = ShoppingCart;
window.ShoppingCartItem = ShoppingCartItem;