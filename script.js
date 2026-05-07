document.getElementById("form").addEventListener("submit", function(e) {

    e.preventDefault();

    // Get values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let city = document.getElementById("city").value;

    // Create object
    let user = {
        name: name,
        email: email,
        city: city
    };

    // Get old data
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add new data
    users.push(user);

    // Save to local storage
    localStorage.setItem("users", JSON.stringify(users));

    // AJAX POST Method
    let xhttp = new XMLHttpRequest();

    xhttp.open("POST", "https://jsonplaceholder.typicode.com/posts", true);

    xhttp.setRequestHeader("Content-type", "application/json");

    xhttp.send(JSON.stringify(user));

    alert("Registration Successful");

    // Open next page
    window.location = "display.html";

});