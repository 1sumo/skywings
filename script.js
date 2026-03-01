const closem = document.getElementById('close')
const menu = document.getElementById('menu')
const li = document.getElementById('nav')


menu.addEventListener('click', () =>{
  li.style.transform="translateY(0)"
})
closem.addEventListener('click', () =>{
  li.style.transform="translateY(-100%)"
})