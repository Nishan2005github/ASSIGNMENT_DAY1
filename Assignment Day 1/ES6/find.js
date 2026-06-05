let products = [
    {ID: 1, Name: "Laptop" , RAM : "16 GB" , ROM : "456 GB"},
    {ID: 2, Name: "Mobile" , RAM : "8 GB" , ROM : "128 GB"},
    {ID: 3, Name: "Tablet" , RAM : "4 GB" , ROM : "32 GB"}
];

let result = products.find(product => product.ID === 2);

console.log(result);