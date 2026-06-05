async function getUser() {
    return "User Data Loaded";
}

async function display() {
    let data = await getUser();
    console.log(data);
}

display();