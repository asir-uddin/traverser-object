// let price = 55;
// let com_price = price;

// com_price = 69;
// price = 90;
// console.log(price);
// console.log(com_price);

// let products = [24, 56, 67, 87];
// let com_products = products;

// products[1]=44;
// console.log(products);
// console.log(com_products);


const products = [24, 56, 67, 87];
const com_products = [];


for(const product of products){
    com_products.push(product);
}
products[1] = 44;
com_products[0]= 99;
console.log(products);
console.log(com_products);