function showMessage() {
    alert("Admissions Open! Visit College Office for more details.");
}
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {
        alert("Please fill all fields!");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}
function loginCheck() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user == "admin" && pass == "1234") {
        alert("Login Successful!");
        return true;
    } else {
        alert("Invalid Username or Password");
        return false;
    }
}
function toggleDark() {
    document.body.classList.toggle("dark");
}
<script>
function toggleSection(id, element) {
    const list = document.getElementById(id);

    list.classList.toggle("show");
    element.classList.toggle("active");
}
</script>function validateForm(event) {
    event.preventDefault(); // stop page reload

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        document.getElementById("responseMsg").innerText = "⚠️ Please fill all fields!";
        document.getElementById("responseMsg").style.color = "red";
        return false;
    }

    document.getElementById("responseMsg").innerText =
        "✅ Thank you " + name + "! Your message has been submitted successfully.";

    document.getElementById("responseMsg").style.color = "green";

    // clear form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";

    return false;
}