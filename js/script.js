const email='hr@nhaamerica.com';const modal=document.querySelector('dialog');document.querySelectorAll('[data-modal]').forEach(b=>b.addEventListener('click',()=>{const c=b.dataset.modal==='candidate';document.querySelector('#mt').textContent=c?'For Candidates':'For Employers';document.querySelector('#ms').textContent=c?'Explore Your Next Career Opportunity':'Find the Right Talent for Your Business';document.querySelector('#md').textContent=c?'To be considered for future opportunities, please send your resume to:':'For recruitment services and business inquiries, please contact us at:';document.querySelector('#modal-status').textContent='';modal.showModal()}));document.querySelector('.close').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const status=document.querySelector(b.closest('dialog')?'#modal-status':'#contact-status');try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(email)}else{const t=document.createElement('textarea');t.value=email;(b.closest('dialog')||document.body).append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error('copy failed')}status.textContent='Email address copied.';if(b.classList.contains('copy-icon')){b.dataset.tip=status.textContent;b.classList.add('copied')}else b.textContent=status.textContent}catch{status.textContent='Please copy the email address manually.';if(b.classList.contains('copy-icon')){b.dataset.tip=status.textContent;b.classList.add('copied')}else b.textContent=status.textContent}setTimeout(()=>{status.textContent='';if(b.classList.contains('copy-icon')){b.dataset.tip='Copy Email Address';b.classList.remove('copied')}else b.textContent='Copy Email Address'},2000)}));const d=new Date();document.querySelector('#year').textContent=d.getFullYear();document.querySelector('#years').textContent=d.getFullYear()-2015-(d.getMonth()<6?1:0);const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
// Client logos in specified order, repeated 3x for continuous marquee
const clientOrder=['Hanwha','Hyosung','Bmw','Chrysler','Honda','Hyundai','Kia','LG','Sk','Samsung','Tesla','Lotte'];
const narrowLogos=new Set(['Sk','Tesla','Honda','Bmw']);
const clients=clientOrder.map(name=>({src:'assets/clients/'+name+'.png',alt:name,narrow:narrowLogos.has(name)}));const track=document.querySelector('#client-track');
const marquee=document.querySelector('.marquee');
let isPaused=false;

function buildTrack(){
  track.innerHTML='';
  for(let rep=0;rep<3;rep++){
    const group=document.createElement('div');
    group.className='group';
    if(rep>0)group.setAttribute('aria-hidden','true');
    clients.forEach(c=>{
      const im=document.createElement('img');
      im.src=c.src;
      im.alt=c.alt;
      if(c.narrow)im.classList.add('logo-narrow');
      group.append(im);
    });
    track.append(group);
  }
}
buildTrack();

// Click on carousel to pause/resume
marquee.addEventListener('click',()=>{
  isPaused=!isPaused;
  track.style.animationPlayState=isPaused?'paused':'running';
});
const resizeMarquee=()=>{track.style.setProperty('--marquee-width',marquee.clientWidth+'px');track.style.setProperty('--marquee-duration',Math.max(20,track.scrollWidth/2/30)+'s')};new ResizeObserver(resizeMarquee).observe(marquee);resizeMarquee();
