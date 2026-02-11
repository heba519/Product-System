'use strict';
class Person {
    #name;
    #phone;
    #address;
    constructor(name, address, phone) {
        this.#name = name;
        this.#address = address;
        this.#phone = phone;
    }

    getName() {
        return this.#name;
    }
    getPhone() {
        return this.#phone;
    }
    getAdress() {
        return this.#address;
    }
}
class Product {
    #id;
    #name;
    #price;

    constructor(id, name, price) {
        this.#id = id;
        this.#name = name;
        this.#price = price;
    }
    getId() {
        return this.#id;
    }

    getName() {
        return this.#name;
    }
    getPrice() {
        return this.#price;
    }
    getSummary() {
        return `product name :${this.#name} , price : ${this.#price} `;
    }
}

class Customer extends Person {
    #cusID;
    constructor(name, address, phone, cusID) {
        super(name, address, phone);
        this.#cusID = cusID;
    }
    getcusID() {
        return this.#cusID;
    }
}

class OrderItem {
    #Product; //this is an product object from Product class
    #quantity;
    constructor(product, quantity) {
        this.#Product = product;
        this.#quantity = quantity;
    }
    getTotalPrice() {
        return this.#Product.getPrice() * this.#quantity; //getPrice method from Product object
    }
    getSummary() {
        return `${this.#Product.getName()} x ${this.#quantity} = ${this.getTotalPrice()}`;
    }
}
class Order {
    #OrderID;
    #Customer;
    #items;
    constructor(orderID, Customer) {
        this.#OrderID = orderID;
        this.#Customer = Customer;
        this.#items = [];
    }

    addProduct(product, quantity) {
        const item = new OrderItem(product, quantity);
        this.#items.push(item);
    }

    calculateTotal() {
        let total = 0;
        for (const item of this.#items) {
            total += item.getTotalPrice();
        }
        return total;
    }

    getSummary() {
        console.log(`Odrder ID : ${this.#OrderID}`);
        console.log(`Customer : ${this.#Customer.getName()}`);
        console.log(`items :`);
        for (const item of this.#items) {
            console.log(`- ${item.getSummary()}`);
        }

        console.log(`Total : ${this.calculateTotal()}`);
    }
}

// Products
const laptop = new Product(1, 'Laptop', 1200);
const mouse = new Product(2, 'Mouse', 25);

console.log(laptop);
// Customer
const customer = new Customer('Heba', 'toril', 213445, 103);
console.log(customer);
// Order
const order = new Order(5001, customer);
order.addProduct(laptop, 1);
order.addProduct(mouse, 2);

// Display Order Summary
order.getSummary();
