/*
=====================================================
 SCRIPT PRINCIPAL
 ESPERANCA PARA O AMANHA
=====================================================

 Este arquivo contem todas as interacoes
 do site utilizando JavaScript puro.

 Funcionalidades:

 - Menu mobile
 - Tema claro/escuro
 - Contadores animados
 - Animacoes ao rolar
 - Botao voltar ao topo
 - Formulario demonstrativo

=====================================================
*/


/*
=====================================================
 MENU MOBILE
=====================================================
*/


const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");


menuToggle.addEventListener("click", () => {


    navMenu.classList.toggle("active");


    const icon = menuToggle.querySelector("i");


    if(navMenu.classList.contains("active")){


        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");


    } else {


        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");


    }


});



/*
=====================================================
 FECHAR MENU AO CLICAR EM UM LINK
=====================================================
*/


const navLinks = document.querySelectorAll(".nav-menu a");


navLinks.forEach(link => {


    link.addEventListener("click", () => {


        navMenu.classList.remove("active");


        const icon = menuToggle.querySelector("i");


        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");


    });


});



/*
=====================================================
 TEMA CLARO E ESCURO
=====================================================
*/


const themeToggle = document.getElementById("themeToggle");


const themeIcon = themeToggle.querySelector("i");


const savedTheme = localStorage.getItem("theme");



if(savedTheme === "dark"){


    document.body.classList.add("dark-mode");


    themeIcon.classList.remove("fa-moon");

    themeIcon.classList.add("fa-sun");


}



themeToggle.addEventListener("click", () => {


    document.body.classList.toggle("dark-mode");


    const darkModeEnabled =

        document.body.classList.contains("dark-mode");



    if(darkModeEnabled){


        localStorage.setItem("theme","dark");


        themeIcon.classList.remove("fa-moon");

        themeIcon.classList.add("fa-sun");


    } else {


        localStorage.setItem("theme","light");


        themeIcon.classList.remove("fa-sun");

        themeIcon.classList.add("fa-moon");


    }


});



/*
=====================================================
 BOTAO VOLTAR AO TOPO
=====================================================
*/


const backToTop = document.getElementById("backToTop");



window.addEventListener("scroll", () => {


    if(window.scrollY > 500){


        backToTop.classList.add("active");


    } else {


        backToTop.classList.remove("active");


    }


});



backToTop.addEventListener("click", () => {


    window.scrollTo({


        top:0,


        behavior:"smooth"


    });


});



/*
=====================================================
 CONTADORES ANIMADOS
=====================================================
*/


const counters = document.querySelectorAll(".counter");


const speed = 200;



function animateCounter(counter){


    const target =

        Number(counter.getAttribute("data-target"));



    let current = 0;



    const increment =

        Math.ceil(target / speed);



    function update(){


        current += increment;



        if(current < target){


            counter.textContent = current;


            requestAnimationFrame(update);



        } else {


            counter.textContent = target.toLocaleString("pt-BR");


        }


    }



    update();


}



const observerCounters = new IntersectionObserver((entries)=>{


    entries.forEach(entry => {


        if(entry.isIntersecting){


            animateCounter(entry.target);


            observerCounters.unobserve(entry.target);


        }


    });


},{


    threshold:0.5


});



counters.forEach(counter => {


    observerCounters.observe(counter);


});
    observerCounters.observe(counter);

});

/*
=====================================================
 ANIMACOES AO ROLAR A PAGINA
=====================================================
*/


const animatedElements = document.querySelectorAll(

    ".mission-card, .impact-card, .project-card, .testimonial-card, .info-card, .section-header"

);



animatedElements.forEach(element => {


    element.classList.add("fade-in");


});



const scrollAnimation = new IntersectionObserver((entries)=>{


    entries.forEach(entry => {


        if(entry.isIntersecting){


            entry.target.classList.add("show");


            scrollAnimation.unobserve(entry.target);


        }


    });



},{


    threshold:0.15


});



animatedElements.forEach(element => {


    scrollAnimation.observe(element);


});



/*
=====================================================
 FORMULARIO DE CONTATO
=====================================================
*/


const contactForm = document.getElementById("contactForm");



contactForm.addEventListener("submit", (event)=>{


    event.preventDefault();



    const name = document.getElementById("nome").value;



    alert(

        `Obrigado, ${name}! 

Este formulario e apenas demonstrativo.
Nenhuma informacao foi enviada.`

    );



    contactForm.reset();



});



/*
=====================================================
 ANO AUTOMATICO NO FOOTER
=====================================================
*/


const currentYear = new Date().getFullYear();



const footerText = document.querySelector(".footer-bottom p");



if(footerText){


    footerText.innerHTML =

    `© ${currentYear} Esperanca para o Amanha -
    Projeto Escolar Ficticio.
    Todos os direitos reservados.`;


}



/*
=====================================================
 PROTECAO CONTRA LINKS DEMONSTRATIVOS
=====================================================
*/


const fakeLinks = document.querySelectorAll(

    'a[href="#"]'

);



fakeLinks.forEach(link => {


    link.addEventListener("click",(event)=>{


        event.preventDefault();



        alert(

            "Este botao faz parte de uma demonstracao escolar."

        );



    });



});



/*
=====================================================
 ACESSIBILIDADE - TECLA ESC
=====================================================
*/


document.addEventListener("keydown",(event)=>{


    if(event.key === "Escape"){


        navMenu.classList.remove("active");



        const icon = menuToggle.querySelector("i");



        icon.classList.remove("fa-xmark");


        icon.classList.add("fa-bars");



    }


});



/*
=====================================================
 ANIMACAO SUAVE DAS IMAGENS
=====================================================
*/


const images = document.querySelectorAll("img");



images.forEach(image => {


    image.addEventListener("load",()=>{


        image.classList.add("loaded");


    });


});



/*
=====================================================
 LOG INICIAL DO PROJETO
=====================================================
*/


console.log(

    "Esperanca para o Amanha carregado com sucesso."

);