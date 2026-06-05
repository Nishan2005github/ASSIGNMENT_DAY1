let username = "Nishan";
let password = "8798";

function login(user, pass) {
    if (user === username && pass === password) {
        console.log("Login Successful");
    } else {
        console.log("Invalid Username or Password");
    }
}

login("Nishan", "8798");