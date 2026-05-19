document.addEventListener('DOMContentLoaded',function(){
  const btn=document.getElementById('menuBtn');
  const nav=document.getElementById('nav');
  btn.addEventListener('click',e=>{nav.style.display=(nav.style.display==='flex'?'none':'flex');});

  // Simple reveal on scroll
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('reveal');
    });
  },{threshold:0.15});
  document.querySelectorAll('.card, .hero-art, .masonry img, .contact-form').forEach(el=>observer.observe(el));
});
