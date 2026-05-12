document.getElementById("signup-form")
.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    // SAVE USER DATA

    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    // LOGIN STATUS

    sessionStorage.setItem("loggedIn", "true");

    // REDIRECT

    window.location.href = "product.html";

});