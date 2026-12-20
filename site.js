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
