const pages=[...document.querySelectorAll('.page')], paper=document.getElementById('paper'),prev=document.getElementById('prev'),next=document.getElementById('next'),dots=document.getElementById('dots'),folio=document.getElementById('folio'),hint=document.getElementById('hint'),announce=document.getElementById('announce');
// Khách mời được chọn qua tham số ?guest=... trong đường dẫn.
const params = new URLSearchParams(location.search);
const guestKey = (params.get('guest') || '').toLowerCase().trim();
const guest = Object.hasOwn(window.GRADUATION_GUESTS, guestKey)
  ? window.GRADUATION_GUESTS[guestKey] : null;
function setGuestName(name) {
  document.querySelectorAll('.guest-name').forEach(el => { el.textContent = name; });
}
setGuestName(guest ? guest.name : 'Tên khách mời');
if (guest) {
  document.title = 'Thiệp mời tốt nghiệp – ' + guest.name + ' | Ngọc Nhẫn';
  const portrait = document.getElementById('guest-portrait');
  const image = document.getElementById('guest-photo');
  const event = document.getElementById('guest-event');
  const hidePhoto = () => {
    portrait.hidden = true;
    event.classList.remove('has-guest-photo');
  };
  hidePhoto();
  if (guest.photo) {
    image.addEventListener('load', () => {
      if (image.naturalWidth > 0) {
        portrait.hidden = false;
        event.classList.add('has-guest-photo');
      } else hidePhoto();
    });
    image.addEventListener('error', hidePhoto);
    image.src = guest.photo;
  }
} else if (guestKey) {
  document.getElementById('guest-error').hidden = false;
}

const names=['Trang nhất','Hành trình','Thiệp mời','Lời cuối'];let index=0,busy=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
pages.forEach((_,i)=>{const dot=document.createElement('button');dot.type='button';dot.className='dot';dot.setAttribute('aria-label','Đến trang '+(i+1)+': '+names[i]);dot.addEventListener('click',()=>go(i));dots.append(dot)});
function render(){pages.forEach((p,i)=>{p.classList.toggle('active',i===index);p.hidden=i!==index});[...dots.children].forEach((d,i)=>{d.classList.toggle('current',i===index);d.setAttribute('aria-current',i===index?'page':'false')});prev.disabled=index===0;next.textContent=index===3?'Đọc lại':'Lật trang';folio.textContent=names[index]+' · 0'+(index+1);hint.textContent=index===3?'Cảm ơn bạn đã đọc đến trang cuối.':'Chạm vào tờ báo hoặc nút Lật trang để đọc tiếp.';announce.textContent='Trang '+(index+1)+' trên 4: '+names[index];}
function go(i){if(busy||i===index||i<0||i>=pages.length)return;if(reduced){index=i;render();return}busy=true;paper.classList.add('turning');setTimeout(()=>{index=i;render()},220);setTimeout(()=>{paper.classList.remove('turning');busy=false},460)}
function advance(){go(index===3?0:index+1)}
paper.addEventListener('click',e=>{if(!e.target.closest('button,a')&&index<3)advance()});
paper.addEventListener('keydown',e=>{if(e.target!==paper)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();if(index<3)advance()}});
prev.addEventListener('click',()=>go(index-1));next.addEventListener('click',advance);document.getElementById('restart').addEventListener('click',()=>go(0));
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(index+1);if(e.key==='ArrowLeft')go(index-1)});
render();
