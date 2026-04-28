// мобільне меню
let burger = document.querySelector('.burger');
let navList = document.querySelector('.nav-list');

burger.addEventListener('click', function() {
    navList.classList.toggle('active');
});

// валідація форми
const form = document.querySelector(".main-form"); 
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function (event) {
    event.preventDefault(); // зупиняємо відправку

    let isValid = true;
    const fields = ['name', 'email', 'budget', 'subject', 'message'];

    // перевірка пустих полів
    fields.forEach(field => {
        const input = document.getElementById(field);
        input.classList.remove("error");
        
        if (!input.value.trim()) {
            input.classList.add("error");
            isValid = false;
        } 
    });

    // перевірка email
    const emailField = document.getElementById("email");
    if (emailField && !emailPattern.test(emailField.value.trim())) {
        emailField.classList.add("error");
        isValid = false;
    }

    // якщо форма валідна
    if (isValid) {
        alert("форма успішно заповнена!");
        form.reset();
    }
});