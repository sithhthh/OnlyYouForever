const $=id=>document.getElementById(id);
['💕','💗','💖','💝','💓','💗','💕','💖'].forEach((h,i)=>{const s=document.createElement('span');s.className='heart';s.textContent=h;s.style.cssText=`left:${i*12+4}%;animation-delay:-${i*1.7}s`;$('hearts').append(s)});
const msgs=['រាល់ព្រឹក ខ្ញុំនឹកអ្នកមុនព្រះអាទិត្យរះទៅទៀត។','ប្រសិនបើពេលវេលាគឺជាសមុទ្រ ខ្ញុំចង់ហែលជាមួយអ្នករហូតដល់ចុងបំផុត។','អ្នកជាហេតុផលដែលធ្វើឱ្យថ្ងៃធម្មតាក្លាយជាថ្ងៃពិសេស។','បេះដូងខ្ញុំចេះតែស្គាល់ផ្លូវទៅរកអ្នក ទោះវេលាណាក៏ដោយ។','ខ្ញុំមិនត្រូវការអ្វីច្រើនទេ គ្រាន់តែដៃអ្នកនៅជិតខ្ញុំគ្រប់ពេល។','អ្នកគឺជាកំណាព្យដែលខ្ញុំចង់អានរាល់ថ្ងៃ មិនចេះធុញទ្រាន់។','ក្នុងចំណោមមនុស្សរាប់លាននាក់ បេះដូងខ្ញុំរកឃើញតែអ្នក។'];

function tick(){
let d=Math.max(0,Date.now()-new Date(2026,11,23))/1000;
const u=[31557600,2630016,86400,3600,60].map(s=>{const n=Math.floor(d/s);d-=n*s;return n});
$('timer').innerHTML=['ឆ្នាំ','ខែ','ថ្ងៃ','ម៉ោង','នាទី'].map((l,i)=>`<div><b>${String(u[i]).padStart(2,'0')}</b>${l}</div>`).join('');
$('sec').textContent=Math.floor(d)+' វិនាទី';
}
tick();setInterval(tick,1000);
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>$(b.dataset.open).classList.add('show'));
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('.over').classList.remove('show'));
const song=new Audio('https://b.top4top.io/m_3822l6j420.m4a');
song.loop=true;
$('music').onclick=async e=>{
  const b=e.currentTarget;
  if(song.paused){try{await song.play()}catch(err){console.warn(err)}}else song.pause();
  b.setAttribute('aria-pressed',!song.paused);
  b.textContent=song.paused?'♪ តន្ត្រី':'♪ បិទតន្ត្រី';
};
