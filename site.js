const dialog=document.getElementById('lightbox');
const expanded=document.getElementById('expanded');
const caption=document.getElementById('image-caption');
let active;
document.querySelectorAll('[data-src]').forEach(button=>button.addEventListener('click',()=>{
 active=button;
 expanded.src=button.dataset.src;
 expanded.alt=button.dataset.caption;
 caption.textContent=button.dataset.caption;
 dialog.showModal();
}));
document.getElementById('close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{expanded.removeAttribute('src');active?.focus()});
document.getElementById('copy').addEventListener('click',async()=>{
 const message=document.getElementById('copied');
 try{await navigator.clipboard.writeText('alexstudio_mc');message.textContent='Discord username copied.'}catch{message.textContent='Discord username: alexstudio_mc'}
});

// Play the lightweight version on small/touch displays; keep the full-resolution film on desktop.
const film=document.getElementById('preview-film');
if(film && window.matchMedia('(min-width: 801px) and (pointer: fine)').matches){
  film.poster='assets/01-city.webp';
  film.src='assets/Harbor-City-Scored-Preview.mp4';
}
// Retry the lightweight still when a full-resolution picture cannot be retrieved.
for(const photo of document.querySelectorAll('picture img')){
  photo.addEventListener('error',()=>{
    const picture=photo.closest('picture');
    if(!picture?.querySelector('source'))return;
    picture.querySelectorAll('source').forEach(source=>source.remove());
    photo.src=photo.getAttribute('src');
  },{once:true});
}
