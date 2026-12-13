
// author: waqas-hanif

// B1: Variables
const shopName = "Campus Chai Corner";
let cupsSold = 0;
const isOpen = true;

// B1: Functions
function welcome(name) {
  return "Welcome, " + name + "!";
}

function totalPrice(price, quantity) {
  return price * quantity;
}

function slicesLeft(slices, people) {
  return slices % people;
}

function ticketPrice(age) {
  if (age < 12) {
    return 50;
  } else {
    return 100;
  }
}

function canVote(age, hasId) {
  return age >= 18 && hasId === true;
}

// Part C: Fixed functions
function withTax(price) {
  return price + price * 10 / 100;
}

function addPoints(score, points) {
  let total = score;
  total = total + points;
  return total;
}

function isFree(price) {
  if (price === 0) {
    return true;
  } else {
    return false;
  }
}
