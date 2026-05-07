let users = JSON.parse(localStorage.getItem("users")) || [];

let data = document.getElementById("data");

users.forEach(function(user) {

    data.innerHTML += `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.city}</td>
        </tr>
    `;

});