
function validatelogin(event) {
    event.preventDefault();
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    var validuser = "srcc";
    var validpass = "srcc77";

    if (username === validuser && password === validpass)
         {
           alert("Successfully Login") 
           window.location.href="Event.html";
        }
    else {
        alert("Invalid Username or Password")
    }
}