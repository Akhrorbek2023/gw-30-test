let nav = document.querySelector('nav')
let btn = document.querySelector(".dark-btn")
let sun = document.querySelector("#sun")
let moon = document.querySelector("#moon")
let hero = document.querySelector(".hero")


const darkMode = () => {
    moon.classList.toggle("hidden")
    sun.classList.toggle('hidden')
    nav.classList.toggle("dark-nav")
}



btn.addEventListener('click' , darkMode)


console.log("Working clean");
