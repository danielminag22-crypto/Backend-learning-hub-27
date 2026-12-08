/*
 * Part 0 - The Buggy JavaScript
 * 
 * 
 * 
 * 
 *
 * 
 */

// ============================================================
// Part 1 - Add Types
// ============================================================

// function calculateOrderTotal(
//     items:
//         {
//             price: number;
//             quantity: number;
//         }[],
    
//     discount: number
    
// ): number {
//     let total: number = 0;

//     for (let item of items) {
//         total += item.price * item.quantity;
//     }

//     return total - discount;
    
// }

// const order = {
//     customer: "layla",
//     items: [
//         {price:250 , quantity:2}
//         {price:100 , quantity:1}
//     ]
// }

// console.log(calculateOrderTotal(order.items, "50"));
// console.log(order.shippingAddress.city);



// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";
function canCancelOrder(status: OrderStatus): boolean{
    if (status === "pending" || status === "shipped") {
        return  true;
    }
    else {
        return false;
    }
}

console.log(canCancelOrder("pending"))
console.log(canCancelOrder("delivered"))
    
// console.log(canCancelOrder("delivered"))



// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin = [number, number];

let x: WarehouseBin = [4, 12];
console.log(x);

// let y: WarehouseBin = [12, "A"];


// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
interface Product {
    id: string
    name: string
    price: number
    costPrice: number
}

interface OrderItem {
    product: Product
    quantity: number
}

interface Order{
    id: string
    customer: string
    items: OrderItem[]
    status: OrderStatus
    shippedAt?: string
    readonly createdAt: string 


}

// b) Create some data //

const product: Product = {
    id: "101",
    name: "Mechanical Keyboard",
    price: 1500,
    costPrice: 1000
}

const pendingOrder: Order = {
    id: "101",
    customer: "Layla",
    items: [
        {
            product: product,
            quantity: 2
        }
    ],
    status: "pending",
    createdAt: new Date().toISOString()
};


// c) Ship it //

pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString()

console.log(pendingOrder)

// pendingOrder.status = "refunded"


// // d) Test `readonly` //

// pendingOrder.createdAt = "2020-01-01"

// e) Update the total function //

function calculateOrderTotal(
    items: OrderItem[],
    discount: number = 0
): number {

    let total: number = 0;

    for (let item of items) {
        total += item.product.price * item.quantity;
    }

    return total - discount;
}


// ============================================================
// Part 5 - Type Narrowing
// ============================================================

function findProductById(id: string | number): Product | undefined {
    const searchId = typeof id === "number" ? id.toString() : id;

    if (searchId === product.id) {
        return product;
    }

    else {
        return undefined;
    }
}


// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(items: T[]): T | undefined {
    return items[0];
}

console.log(getFirst(pendingOrder.items));

console.log(getFirst(["Apple", "Banana", "Orange"]));

console.log(getFirst([] as string[]));

interface ApiResponse<T> {
    data: T;
    message: string;
}

const orderResponse: ApiResponse<Order> = {
    data: pendingOrder,
    message: "Order retrieved successfully"
};

console.log(orderResponse);

const productResponse: ApiResponse<Product> = {
    data: product,
    message: "Product retrieved successfully"
};

console.log(productResponse);


// const invalidResponse: ApiResponse<Order> = {
//     data: "Hello",
//     message: "Invalid response"
// };





// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct = Omit<Product, "id">;

type ProductPreview = Pick<Product, "id" | "name">;

type ProductUpdate = Partial<Omit<Product, "id">>;
const changes: ProductUpdate = {
    price: 1800
};
type PublicProduct = Omit<Product, "costPrice">;

const newProduct: NewProduct = {
    name: "Mouse",
    price: 500,
    costPrice: 300
};

const productPreview: ProductPreview = {
    id: "101",
    name: "Mechanical Keyboard"
};

const productUpdate: ProductUpdate = {
    price: 1800
};

const publicProduct: PublicProduct = {
    id: "101",
    name: "Mechanical Keyboard",
    price: 1500
};

console.log(newProduct);
console.log(productPreview);
console.log(productUpdate);
console.log(publicProduct);

function createProduct(input: NewProduct): Product {
    return {
        id: Math.random().toString(36).slice(2, 9),
        ...input
    };
}

const createdProduct = createProduct(newProduct);

console.log(createdProduct);


function updateProduct(
    product: Product,
    changes: ProductUpdate
): Product {
    return {
        ...product,
        ...changes
    };
}

const updatedProduct = updateProduct(product, {
    price: 1800
});

console.log("Original product:", product);
console.log("Updated product:", updatedProduct);

function toPublicProduct(product: Product): PublicProduct {
    const { costPrice, ...publicData } = product;

    return publicData;
}

const publicData = toPublicProduct(product);

console.log(publicData);

// console.log(publicData.costPrice);
