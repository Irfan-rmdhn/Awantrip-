
const navbar = document.getElementById('navbar');
const menu = document.getElementById('menu');
const logo = document.getElementById('logo');

window.addEventListener('scroll', () => {

    const isScrolled = window.scrollY > 50;

    navbar.classList.toggle('fixed', isScrolled);
    navbar.classList.toggle('absolute', !isScrolled);

    navbar.classList.toggle('bg-white', isScrolled);
    navbar.classList.toggle('shadow-md', isScrolled);

    menu.classList.toggle('bg-white', !isScrolled);
    menu.classList.toggle('bg-transparent', isScrolled);

    logo.classList.toggle('text-white', !isScrolled);
    logo.classList.toggle('text-gray-900', isScrolled);

});
