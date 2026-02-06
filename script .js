function applyDiscount(price, discount) {
  return price - discount;
}

console.log(applyDiscount(1000, 200)); // 800
console.log(applyDiscount(500, 50));   // 450

function checkResult(marks) {
  if (marks >= 50) {
    return "Pass";
  } else {
    return "Fail";
  }
}

console.log(checkResult(70)); // Pass
console.log(checkResult(40)); // Fail

function placeOrder(callback) {
  console.log("Order placed");
  callback();
}

function orderReady() {
  console.log("Order is ready!");
}

placeOrder(orderReady);

function sendOTP(cb, otp) {
  console.log("Sending OTP...");
  cb(otp);
}

function receiveOTP(code) {
  console.log("OTP received:", code);
}

sendOTP(receiveOTP, 1234);

function addMoney(balance) {
  balance = balance + 500;
  return balance;
}

let originalBalance = 1000;

console.log("Original Balance:", originalBalance);

let newBalance = addMoney(originalBalance);

console.log("Returned Balance:", newBalance);

function addItem(cart) {
  cart.push("Shoes");
}

let cart = ["Shirt", "Pants"];

console.log("Before:", cart);

addItem(cart);

console.log("After:", cart);

function updateName(user) {
  user.name = "Ahmed";
}

let user = { name: "Ali" };

updateName(user);

console.log(user); // { name: "Ahmed" }

function calculate(cb, a, b) {
  cb(a, b);
}

function addNumbers(x, y) {
  console.log("Result:", x + y);
}

calculate(addNumbers, 5, 10); // Result: 15

