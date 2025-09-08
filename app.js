const btn = document.getElementById('btnMENU');
const menu= document.getElementById('menu');
const btnclose= document.getElementById('menuclose');

btn.addEventListener('click', ()=>{
    menu.classList.add('isOpen')
});

btnclose.addEventListener('click', ()=>{
    menu.classList.remove('isOpen')
});