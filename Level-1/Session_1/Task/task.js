/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================

let studentName = "Ahmed"
const pizzaFlavor = "pepperoni"

// ==========================================
// 2️⃣ Data Types
// ==========================================

let hungerlevel = 10
let isPizzahot = true
let deliveryAddress = " 8 شارع الجسر"

console.log(typeof(hungerlevel))
console.log(typeof(isPIzzahot))
console.log(typeof (deliveryAddress))

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let ordertotal = "85";
ordertotal = Number(ordertotal);

let tip = 15;

let extraPound = Number(true);

let finalTotal = ordertotal + tip + extraPound;

console.log("Order Total:", ordertotal);
console.log("Tip:", tip);
console.log("Extra Pound:", extraPound);
console.log("Final Total:", finalTotal);

// ==========================================
// 4️⃣ Basic Operators
// ==========================================

let pizzacost = 100

let totalBill = pizzacost + tip 
console.log(totalBill)

let minuteswaiting = 45 + 15

if (minuteswaiting % 2 == 0) {
    console.log("Even");
}

else {
    console.log("Odd");
}

// ==========================================
// 5️⃣ Operator Precedence
// ==========================================

2 + 3 * 4 - 1 //( Answer = 13 )
(2 + 3) * (4 - 1) //( Answer = 15 )
 
// ==========================================
// 6️⃣ If / Else Statements
// ==========================================

if (isPizzahot = true && hungerlevel > 7) {
    console.log("OPEN THE DOOR AND SPRINT")
}

else if (hungerlevel > 5 && hungerlevel < 7) {
    console.log("Walk, you have dignity")
}

else {
    console.log("Order sushi next time")
}

// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

hungerlevel > 5;
if (hungerlevel > 5) {
    console.log("Hungry");
}

// ==========================================
// 8️⃣ Strings
// ==========================================

console.log(pizzaFlavor.toLocaleUpperCase())
console.log(pizzaFlavor.length)
console.log(pizzaFlavor.includes("pepper"))

// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`Student Name : ${studentName}`)
console.log(`pizzaflavor : ${pizzaFlavor}`)
console.log(`Total Bill : ${totalBill}`)
console.log(`Minutes Waiting : ${minuteswaiting}`)

// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let toppings = ["pizza" , "Salad" , "Cheese"];
let order = {
    customer: "Daniel",
    flavor: "BBQ",
    isDelivered: false
};

order.isDelivered = true;

console.log(toppings);
console.log(order);

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

/*
   The Pizza Delivery Tragedy:
   Khaled is delivering pizzas to hungry customers.
   He calculates the total bill, including the tip,
   but Ahmed is his first stop, so he must stop
   delivering as soon as he reaches Ahmed.
*/
//Calculate the total price + tip
function calculateTotal(price, tip){
    return price + tip;
}

const calculateTotal_arrow = (price, tip) => {
    return price + tip;
} 

console.log(calculateTotal(100, 15));
console.log(calculateTotal_arrow(100, 15));


// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================

let khaled = ["Ahmed", "Sara", "Mona", "Tarek"]

for (let i = 0; i < khaled.length; i++){
    
    console.log(`Delivering to ${khaled[i]}`);

    if (khlaed[i] === "Ahmed") {
        break;
    }
}



// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

/*
   The Pizza Delivery Tragedy:
   Khaled is delivering pizzas to hungry customers.
   He calculates the total bill, including the tip,
   but Ahmed is his first stop, so he must stop
   delivering as soon as he reaches Ahmed.
*/
//Calculate the total price + tip

// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
