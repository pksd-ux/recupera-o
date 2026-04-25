
const navbar = document.querySelector('.navbar');


let ultimoScroll = 0;


window.addEventListener('scroll', function() {
    
    
    let scrollAtual = window.scrollY;
    
    
    if (scrollAtual <= 0) {
        navbar.classList.remove('escondida');
        return; 
    }
    
    
    if (scrollAtual > ultimoScroll) {
        
        navbar.classList.add('escondida');
    } else {
       
        navbar.classList.remove('escondida');
    }
    
    ultimoScroll = scrollAtual;
});