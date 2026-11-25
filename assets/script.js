
const menuBtn=document.querySelector('.menu-toggle'),nav=document.querySelector('.navlinks');
if(menuBtn&&nav){menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));}
document.querySelectorAll('[data-whatsapp]').forEach(el=>el.addEventListener('click',e=>{
 const msg=el.getAttribute('data-message')||'Olá! Gostaria de mais informações sobre os produtos e serviços.';
 window.open('https://wa.me/552126214346?text='+encodeURIComponent(msg),'_blank','noopener');
}));
const contactForm=document.querySelector('#contactForm');
if(contactForm){contactForm.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(contactForm);const msg=`Olá! Gostaria de entrar em contato.%0A Nome: ${d.get('nome')}%0A E-mail: ${d.get('email')}%0A Assunto: ${d.get('assunto')}%0A Mensagem: ${d.get('mensagem')}`;window.open('https://wa.me/552126214346?text='+encodeURIComponent(decodeURIComponent(msg)),'_blank','noopener');});}
const search=document.querySelector('#productSearch');
if(search){search.addEventListener('input',()=>{const q=search.value.toLowerCase();document.querySelectorAll('.product').forEach(p=>p.style.display=p.innerText.toLowerCase().includes(q)?'':'none');});}
