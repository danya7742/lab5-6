let burger = document.querySelector('.burger');
let navList = document.querySelector('.nav-list');

burger.addEventListener('click', function() {
    navList.classList.toggle('active');
});