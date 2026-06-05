async function login() {
    try {
        let success = true;

        if (!success) {
            throw "Login Failed";
        }

        console.log("Login Successful");

    } catch (error) {
        console.log(error);
    }
}

login();