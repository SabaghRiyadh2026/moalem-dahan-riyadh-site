document.addEventListener('DOMContentLoaded',()=>{
  const year=document.getElementById('year');
  if(year) year.textContent=new Date().getFullYear();

  const wall=document.getElementById('previewWall');
  document.querySelectorAll('.swatch').forEach(button=>{
    button.addEventListener('click',()=>{
      if(wall) wall.style.background=button.dataset.color;
      document.querySelectorAll('.swatch').forEach(item=>item.classList.remove('active'));
      button.classList.add('active');
    });
  });

  // أزرار اتصال وواتساب عائمة تظهر في جميع الصفحات حتى عند نسيان إضافتها داخل HTML.
  if(!document.querySelector('.floating-actions')){
    const actions=document.createElement('div');
    actions.className='floating-actions';
    actions.setAttribute('aria-label','طرق التواصل السريعة');
    actions.innerHTML='<a class="float-call" href="tel:0502365935" aria-label="اتصل الآن على 0502365935"><span class="float-icon" aria-hidden="true">☎</span><span>اتصل الآن</span></a><a class="float-whatsapp" href="https://wa.me/966502365935" target="_blank" rel="noopener" aria-label="تواصل عبر واتساب"><span class="float-icon" aria-hidden="true">◉</span><span>واتساب</span></a>';
    document.body.appendChild(actions);
  }

  // معرض صور خاص بكل خدمة، باستخدام صور الأعمال الموجودة بالفعل في المستودع.
  const galleries={
    'apartment-paint.html':[
      ['images/riyadh-interior-1.jpg','دهانات وتشطيب داخلي','نموذج دهانات داخلية'],
      ['images/riyadh-interior-2.jpg','تشطيب جدران داخلية','تفاصيل التشطيب الداخلي']
    ],
    'ceiling-paint.html':[
      ['images/1797013463025.jpg','سقف جبس بورد بإضاءة مخفية وتشطيب داخلي','تشطيب سقف وإضاءة مخفية'],
      ['images/12-1.jpg','تشطيب سقف وممر داخلي','تفاصيل السقف والممر']
    ],
    'gypsum-board.html':[
      ['images/1797013468490.jpg','تركيب ألواح الجبس بورد على الهيكل المعدني','مرحلة تركيب الجبس بورد'],
      ['images/1797013463025.jpg','سقف جبس بورد بتصميم وإضاءة مخفية','تشطيب أسقف الجبس بورد']
    ],
    'epoxy-paint.html':[
      ['images/1796989468696.jpg','أرضية إيبوكسي لامعة بتأثير رخامي في مساحة داخلية','أرضية إيبوكسي لامعة']
    ],
    'door-paint.html':[
      ['images/12-1.jpg','أبواب وممر داخلي بتشطيب ودهانات متناسقة','تشطيب الأبواب والممرات']
    ],
    'restoration.html':[
      ['images/paint-restoration.jpg','نموذج معالجة وتجديد الدهانات','ترميم وتجديد الدهانات']
    ],
    'jotun-paint.html':[
      ['images/riyadh-interior-1.jpg','نموذج دهانات داخلية','تشطيب داخلي'],
      ['images/riyadh-interior-2.jpg','نموذج آخر لتنسيق الدهانات','تنسيق الألوان والتشطيب']
    ],
    'living-room-paint.html':[
      ['images/riyadh-interior-2.jpg','دهانات صالات ومجالس','تشطيب الصالات'],
      ['images/riyadh-interior-1.jpg','ألوان وتشطيبات داخلية','دهانات داخلية']
    ],
    'rooms-paint.html':[
      ['images/riyadh-interior-1.jpg','دهانات غرف داخلية','دهانات الغرف'],
      ['images/riyadh-interior-2.jpg','تشطيب الجدران الداخلية','تشطيب الجدران']
    ],
    'outdoor.html':[
      ['images/riyadh-exterior-1.jpg','دهانات واجهات خارجية','تشطيب الواجهات'],
      ['images/riyadh-exterior-2.jpg','أعمال دهانات خارجية','دهانات خارجية'],
      ['images/villa-exterior-premium.jpg','واجهة فيلا','دهان واجهات الفلل']
    ],
    'pergolas-riyadh.html':[
      ['مظلات-سيارات.jpg.webp','مظلة سيارات','تنفيذ مظلات سيارات'],
      ['مظلات-مدارس-30.webp','مظلات ساحات','مظلات للمساحات المفتوحة']
    ],
    'iron-works-riyadh.html':[
      ['سواتر-حديد-28.webp','ساتر حديد','أعمال حديد وسواتر'],
      ['مظلات-سيارات.jpg.webp','هيكل مظلة سيارات','أعمال المظلات المعدنية']
    ],
    'sawater-riyadh.html':[
      ['سواتر-حديد-28.webp','سواتر حديد','تنفيذ سواتر حديد'],
      ['سواتر-بلاستيك-9.webp','سواتر بلاستيك','تنفيذ سواتر بلاستيك']
    ],
    'mazallat-riyadh.html':[
      ['مظلات-سيارات.jpg.webp','مظلات سيارات','مظلات مواقف السيارات'],
      ['مظلات-مدارس-30.webp','مظلات ساحات','مظلات ساحات المدارس']
    ]
  };
  const page=location.pathname.split('/').pop()||'index.html';
  const items=galleries[page];
  if(items && !document.querySelector('.work-gallery,.gallery-section,.gallery-grid')){
    const section=document.createElement('section');
    section.className='work-gallery';
    section.setAttribute('aria-label','صور ونماذج من أعمال الخدمة');
    const heading=document.createElement('h2');
    heading.textContent='صور ونماذج من أعمالنا';
    const grid=document.createElement('div');
    grid.className='work-gallery-grid';
    items.forEach(([src,alt,caption])=>{
      const figure=document.createElement('figure');
      const img=document.createElement('img');
      img.src=src; img.alt=alt; img.loading='lazy';
      const figcaption=document.createElement('figcaption');
      figcaption.textContent=caption;
      figure.append(img,figcaption); grid.appendChild(figure);
    });
    section.append(heading,grid);
    const main=document.querySelector('main');
    const footer=document.querySelector('footer');
    if(footer) footer.parentNode.insertBefore(section,footer);
    else if(main) main.insertAdjacentElement('afterend',section);
    else document.body.appendChild(section);
  }

  const topButton=document.querySelector('.back-to-top');
  if(topButton){
    const toggleTop=()=>topButton.classList.toggle('visible',window.scrollY>350);
    window.addEventListener('scroll',toggleTop,{passive:true});
    toggleTop();
    topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  }
});