$(document).ready(function() {
    if ($("#loginForm").length) {
        $("#loginForm").submit(function(e) {
            e.preventDefault();

            if ($("#email").val() === "" || $("#password").val() === "") {
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Email and Password are Required!"
                });
            } else {
                Swal.fire({
                    icon: "success",
                    title: "Email and Password are Accepted",
                    showConfirmButton: false,
                    timer: 1500
                });
            }
        });
    }
});

function saveData() {

    let first = document.getElementById("firstname");
    let middle = document.getElementById("middlename");
    let last = document.getElementById("lastname");
    let age = document.getElementById("age");
    let email = document.getElementById("email");

    let hasError = false;
    first.classList.remove("error");
    middle.classList.remove("error");
    last.classList.remove("error");
    age.classList.remove("error");
    email.classList.remove("error");

    if(first.value.trim() === ""){
        first.classList.add("error");
        hasError = true;
    }

    if(middle.value.trim() === ""){
        middle.classList.add("error");
        hasError = true;
    }

    if(last.value.trim() === ""){
        last.classList.add("error");
        hasError = true;
    }

    if(age.value.trim() === ""){
        age.classList.add("error");
        hasError = true;
    }

    if(email.value.trim() === ""){
        email.classList.add("error");
        hasError = true;
    }

    if(hasError){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "All fields are required!"
        });
        return;
    }

    
    let table = document.querySelector("#dataTable tbody");
    let newRow = table.insertRow();

    newRow.insertCell(0).innerHTML = first.value;
    newRow.insertCell(1).innerHTML = middle.value;
    newRow.insertCell(2).innerHTML = last.value;
    newRow.insertCell(3).innerHTML = age.value;
    newRow.insertCell(4).innerHTML = email.value;

    Swal.fire({
        icon: "success",
        title: "Saved",
        text: "Data saved successfully!"
    });

}

