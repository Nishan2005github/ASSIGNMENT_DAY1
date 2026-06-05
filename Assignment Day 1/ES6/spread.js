let user1 = {
    Name: "Nishan"
};

let user2 = {
    Age: 21
};

let user3 = {
    College: "ICFAI University, Tripura"
};

let user4 = {
    Stream: "B.Tech CSE"
};

let user5 = {
    ID: "24IUT0010191"
};

let user = {
    ...user1,
    ...user2,
    ...user3,
    ...user4,
    ...user5,
};

console.log(user);