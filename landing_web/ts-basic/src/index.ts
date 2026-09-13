

import { log } from './.util/logger';
import { getProducts, getProductById } from './services/productService';

const products = getProducts();
log("danh sach san pham:")
console.log(products);

const product = getProductById(1);
log("san phan co id=1:")
console.log(product)
