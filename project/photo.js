const modal=document.querySelector('dialog'),picture=modal.querySelector('img');
for(const thumb of document.querySelectorAll('.photos img')){
  thumb.onclick=()=>{picture.src=thumb.src;picture.alt=thumb.alt;modal.showModal()};
  thumb.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();thumb.click()}};
}
modal.onclick=()=>modal.close();
