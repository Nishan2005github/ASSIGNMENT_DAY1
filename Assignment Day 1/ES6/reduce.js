let prices = [1000, 2599, 327];

let total = prices.reduce((sum, price) => {
    return sum + price;
}, 0);

console.log("Total =", total);