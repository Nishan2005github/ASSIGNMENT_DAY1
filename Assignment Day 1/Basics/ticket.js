function totalPrice(ticketPrice, seats) {
    return ticketPrice * seats;
}

let amount = totalPrice(230, 7);

console.log("Total Amount =", amount);