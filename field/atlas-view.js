// Used by the standalone atlas and by each isolated sheet in the guide.
function mountAtlas(root,container){
  for(const sheet of root.querySelectorAll('article')){
    const get=sel=>sheet.querySelector(sel)
    const map=get('.map'),photo=get('.photo-context'),image=get('[data-photo]'),message=get('.status')
    const aerial=get('.aerial'),fade=get('.fade input'),sat=get('[data-view=satellite]')
    const paired=!get('[data-view=photo]'),single=sheet.classList.contains('single')
    const buttons=sheet.querySelectorAll('[data-view]')
    let view=single?'detail':'map',loaded=false,pending=false
    const values={map:100,satellite:54}
    for(const input of sheet.querySelectorAll('input[type=checkbox]')){
      input.onchange=()=>sheet.classList.toggle('no-'+input.value,!input.checked)
    }
    if(fade)fade.oninput=()=>{
      values[view]=Number(fade.value)
      sheet.style.setProperty('--fade',fade.value/100)
    }
    function show(next){
      if(sheet.contains(root.getElementById('load-plan')))get('.scanbar').hidden=next==='photo'
      const picture=next==='photo',detail=next==='detail'
      if(single){
        get('.detail').hidden=!detail
        get('.drawing-title').hidden=!detail
        get('.site-title').hidden=detail||picture
      }
      view=next
      for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.view===view))
      map.hidden=picture||detail
      if(!paired)photo.hidden=!picture
      message.textContent=''
      if(!paired&&get('.photo-toggle'))get('.photo-toggle').hidden=!picture
      if(aerial){
        get('.layers').hidden=picture||detail
        const active=next==='satellite'&&loaded
        sheet.classList.toggle('satellite',active)
        get('.sat-credit').hidden=!active
        if(!picture&&!detail){
          fade.value=values[view]
          fade.oninput()
        }
      }
      if(picture){
        image.onerror=()=>{if(view==='photo')message.textContent='Photo unavailable here. Open the credited original below.'}
        if(!image.complete||!image.naturalWidth)image.src=image.dataset.photo
      }else if(view==='satellite'&&!loaded){
        message.textContent='Loading satellite imagery…'
        if(pending)return
        pending=true
        const urls=[sat.dataset.url,...sat.dataset.retry.split(' ')]
        aerial.onload=()=>{
          pending=false
          loaded=true
          if(view==='satellite')show('satellite')
        }
        aerial.onerror=()=>{
          if(urls.length){aerial.setAttribute('href',urls.shift());return}
          pending=false
          if(view==='satellite'){
            show('map')
            message.textContent='Satellite imagery unavailable. The map is still available offline.'
          }
        }
        aerial.setAttribute('href',urls.shift())
      }
    }
    const targets=sheet.querySelectorAll('.locate button')
    for(const button of targets)button.onclick=()=>{
      const active=button.getAttribute('aria-pressed')!=='true'
      for(const item of targets)item.setAttribute('aria-pressed',String(item===button&&active))
      for(const ring of sheet.querySelectorAll('.focus-ring'))ring.remove()
      get('.locate p').textContent=active?button.dataset.tip:''
      if(!active)return
      if(view==='photo')show(single?'detail':'map')
      const layer=get('input[value=overlay]')
      if(view!=='detail'&&!layer.checked)layer.click()
      if(view!=='detail'&&fade.value<25){fade.value=60;fade.oninput()}
      for(const [which,coords] of [['.map',button.dataset.place],['.detail',button.dataset.detail]]){
        const box=get(which),svg=box.querySelector('svg')
        const ring=document.createElementNS('http://www.w3.org/2000/svg','circle')
        const [x,y,r]=coords.split(',').map(Number)
        ring.setAttribute('class','focus-ring')
        ring.setAttribute('cx',x)
        ring.setAttribute('cy',y)
        ring.setAttribute('r',r)
        svg.append(ring)
        if(box.scrollWidth>box.clientWidth)box.scrollLeft=svg.clientWidth*x/svg.viewBox.baseVal.width-box.clientWidth/2
        if(box.scrollHeight>box.clientHeight)box.scrollTop=svg.clientHeight*y/svg.viewBox.baseVal.height-box.clientHeight/2
      }
    }

    for(const b of buttons)b.onclick=()=>{
      if(b.dataset.view==='photo')get('.locate [aria-pressed=true]')?.click()
      show(b.dataset.view)
    }
  }
  for(const b of root.querySelectorAll('[data-sheet]'))b.onclick=()=>{
    const panel=b.closest('aside'),box=panel.querySelector('.view')
    const close=b.getAttribute('aria-pressed')==='true'
    for(const other of panel.querySelectorAll('button'))other.setAttribute('aria-pressed',false)
    box.hidden=close
    box.replaceChildren()
    if(close)return
    b.setAttribute('aria-pressed',true)
    const img=new Image(),msg=document.createElement('p')
    msg.textContent='Loading…'
    img.alt=b.closest('article').querySelector('h1').textContent+' · '+b.textContent
    img.onload=()=>msg.remove()
    img.onerror=()=>{img.remove();msg.textContent='Could not load the drawing. Try the source link above.'}
    box.append(msg,img)
    box.scrollTo(0,0)
    img.src=b.dataset.sheet
  }
  const scan=root.getElementById('bp14')
  if(!scan)return
  const load=root.getElementById('load-plan'),opacity=root.getElementById('opacity'),slider=opacity.querySelector('input'),statusText=root.getElementById('message')
  slider.oninput=()=>{scan.style.opacity=slider.value/100}
  const switchPlan=()=>{
    const on=container.classList.toggle('scanning')
    load.textContent=on?'Use redrawn plan':'Overlay original BP 14'
    opacity.hidden=!on
    const toggle=scan.closest('article').querySelector('[value=overlay]')
    toggle.checked=true
    toggle.onchange()
    slider.oninput()
  }
  scan.onload=()=>{load.disabled=false;statusText.textContent='';switchPlan();load.onclick=switchPlan}
  scan.onerror=()=>{statusText.textContent='Scan unavailable. Use the archive link below.';load.disabled=false}
  load.onclick=()=>{
    load.disabled=true
    statusText.textContent='Loading the original from BibloRed…'
    scan.setAttribute('href','https://repositorio.biblored.gov.co/server/api/core/bitstreams/3fcc9b9f-e446-4ca8-9729-e1196dc68202/content')
  }
  const loadSection=root.getElementById('load-section'),sectionMsg=root.getElementById('section-message'),sectionBox=root.querySelector('.section-crop')
  loadSection.onclick=()=>{
    if(sectionBox.childElementCount){
      sectionBox.hidden=!sectionBox.hidden
      loadSection.textContent=sectionBox.hidden?'Inspect original section D':'Hide original section D'
      return
    }
    const img=new Image(),frame=document.createElement('div')
    loadSection.disabled=true
    sectionMsg.textContent='Loading BP 18 from BibloRed…'
    img.alt='Rogelio Salmona, BP 18, section D, 1999. See the full sheet below.'
    img.onload=()=>{
      loadSection.disabled=false
      sectionMsg.textContent=''
      loadSection.textContent='Hide original section D'
      frame.append(img)
      sectionBox.replaceChildren(frame)
      sectionBox.hidden=false
    }
    img.onerror=()=>{loadSection.disabled=false;sectionMsg.textContent='Use the BP 18 link below to open the archive.'}
    img.src='https://repositorio.biblored.gov.co/server/api/core/bitstreams/123c1a15-d697-41be-9d83-efed80c95648/content'
  }
  for(const button of root.querySelectorAll('[data-src]'))button.onclick=()=>{
    const img=new Image(), link=document.createElement('a'), box=root.getElementById('archive')
    const url='https://repositorio.biblored.gov.co/server/api/core/bitstreams/'+button.dataset.src+'/content'
    link.href=url
    link.target='_blank'
    link.rel='noopener'
    link.textContent='Loading · Open original in BibloRed ↗'
    img.alt='Rogelio Salmona · '+button.textContent
    img.onload=()=>{link.textContent='Open full resolution in BibloRed ↗'}
    img.onerror=()=>{link.textContent='Image unavailable here · Open at BibloRed ↗'}
    box.replaceChildren(link,img)
    box.scrollTo(0,0)
    img.src=url
  }
}
