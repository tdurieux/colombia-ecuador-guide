// Explanatory drawings shared by the website, booklet and English manuscripts.
// All coordinates are illustrative. No geometry here is a measured survey.
const GuidePlates = (() => {
  const ink='#213f42', sea='#277578', pale='#aed3cb', paper='#fbf6e8', clay='#b44428', sand='#df9960', ochre='#eac27a'
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const path=(d,fill='none',stroke=ink,w=2,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`
  const dot=(x,y,r,fill,stroke='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
  const ring=(x,y,rx,ry,c,edge=ink,w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`
  const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
  const leader=(x,y,toX,toY)=>path(`M${x} ${y}L${toX} ${toY}`,'none',paper,7)+path(`M${x} ${y}L${toX} ${toY}`)+dot(toX,toY,5,ink,paper,2)
  const marker=(n,x,y,toX,toY)=>leader(x,y,toX,toY)+dot(x,y,15,paper,ink,1.4)+`<text x="${x}" y="${y+7}" font-family="Arial,sans-serif" font-size="20" text-anchor="middle" fill="${ink}" font-weight="550">${n}</text>`
  const label=(word,x,y)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${ink}" stroke="${paper}" stroke-width="8" paint-order="stroke" font-family="Arial,sans-serif" font-size="31" font-weight="700">${escape(word)}</text>`
  const group=(transform,s)=>`<g transform="${transform}">${s}</g>`
  const none='none'
  const entries={
    'barichara/1': {
      after:2, anchor:'tapia pisada', title:'Building in earth',
      alt:'Cutaway of a stone footing, courses of tamped soil and a timber box with a rammer at one end.',
      key:[
        [52,253,151,226,'Stone keeps the wall off the wet ground.'],
        [49,124,141,139,'Each band is a layer of packed earth.'],
        [554,149,468,113,'Boards hold the soil in place.'],
        [229,30,318,61,'A heavy rammer packs it down.']
      ],
      draw:()=>path('M42 246l133 -66 388 33 -128 70Z','#e7deca',none)
        +path('M95 191l329 27v45L95 236Z','#94a4a0')+path('M424 218l89 -46v45l-89 46Z','#597774')
        +path('M95 214l329 27 89 -45M128 194v23m61 -18v23m72 -17v23m80 -17v23m50 -18v22M156 219v22m72 -16v21m69 -16v22m69 -16v22m90 -33v22m28 -37v22m-17 -36v23')
        +path('M95 191V82l329 27v109Z',sand)
        +repeat(5,i=>path(`M96 ${92+i*21}l327 27`,none,i%2?clay:'#f4bb7a',5))
        +path('M424 109l89 -46v109l-89 46Z','#a45a39')
        +path('M95 82l89 -46 329 27 -89 46Z','#edb277')
        +repeat(78,i=>dot(165+i*31%228,83+(i*31%228)*.082-i*17%25,1+i%3*.45,'#a35c35'))
        +path('M280 42l234 18v79l-89 47 -235 -19V88Z',ochre)
        +path('M190 88l90 -46 234 18 -89 46Z','#b77943')
        +path('M207 86l75 -37 212 14 -71 37Z','#e9a365')
        +path('M425 106v80l89 -47V60Z','#a8663b')
        +path('M190 114l235 19 89 -47M190 140l235 19 89 -47M190 88l235 18M218 91v77m177 -64v79',none,ink,2)
        +path('M212 82l13 1v96l-13 -1ZM388 96l14 1v96l-14 -1Z','#905537')
        +path('M309 45l47 4 9 30 -60 -5Z',ink)+path('M328 12l11 1 -2 41 -12 -1Z',ochre)
    },
    'ingapirca/0': {
      after:2,anchor:'andesite',title:'Behind the curve',
      alt:'A section through the curved retaining wall shows the joints in the facing and the loose material behind it.',
      key:[
        [44,232,106,177,'Green andesite forms the outer face.'],
        [486,259,413,195,'The joints turn with the curve of the wall.'],
        [550,52,365,77,'Clay and rubble fill the space behind it.']
      ],
      draw:()=>path('M48 174Q226 323 547 207L539 226Q208 346 48 195Z','#dbd7bd',none)
        +path('M70 73Q212 2 493 64L511 186Q189 257 70 73Z','#c37c4a')
        +repeat(55,i=>{
          const x=126+(i*51)%342,y=55+i*23%42+Math.sin((x-120)/340*Math.PI)*20
          return path(`M${x} ${y}l11 -7 15 3 3 8 -18 4Z`,[sand,'#88513a',ochre][i%3],'#875536',1.2)
        })
        +path('M70 73Q220 207 511 86L491 58Q222 150 102 59Z','#d4ddbf')
        +path('M70 73Q220 207 511 86V208Q220 329 70 195Z','#7e9c8b')
        +path('M511 86L491 58V175L511 208Z','#4a7068')
        +repeat(4,j=>{
          const pt=(t,y=0)=>[70+300*t+141*t*t,73+268*t-255*t*t+30.5*j+y]
          let s=''
          for(let t=0;t<1;){
            const u=Math.min(1,t+(t===0&&j%2?.084:.165))
            s+=path(`M${pt(t)}Q${pt(t)[0]+(u-t)*(150+141*t)} ${pt(t)[1]+(u-t)*(134-255*t)} ${pt(u)}L${pt(u,30.5)}Q${pt(t)[0]+(u-t)*(150+141*t)} ${pt(t)[1]+(u-t)*(134-255*t)+30.5} ${pt(t,30.5)}Z`,['#91ab98','#a6bba3','#729487','#b7c5aa'][(j+Math.round(6*t))%4])
            t=u
          }
          return s
        })
    },
    'salento/1': {
      after:3,anchor:'pulping',wide:true,title:'Washed coffee',
      alt:'From left to right, a ripe cherry is picked, the pulp comes off, the seeds are washed and they dry in their parchment skins.',
      caption:'The pulp comes off at the mill. Each seed dries inside a thin skin called parchment.',
      draw:()=>{
        const seed=(x,y,angle,c)=>group(`translate(${x} ${y}) rotate(${angle})`,
          ring(0,0,21,35,c)+path('M0 -31C-11 -7 9 10 0 31',none,'#916438',3)+path('M-9 -20Q-21 0 -10 19',none,paper,3))
        return repeat(4,i=>ring(81+i*146,209,55,7,'#e2d9bf',none))
          +path('M83 117Q79 43 23 42Q28 88 83 94Z',sea)
          +path('M32 52L77 91',none,pale,3)+path('M83 108Q80 66 103 43',none,ink,6)
          +path('M82 97C33 77 5 169 62 192C132 222 157 80 82 97Z',clay)
          +path('M72 107Q47 113 43 146',none,'#f09161',8)
          +path('M174 139C150 55 286 53 280 137L258 116Q224 92 174 139Z',clay)
          +path('M174 139Q213 70 280 137Q238 115 174 139Z',ochre)
          +seed(205,161,13,'#e4d99e')+seed(253,161,-13,'#e4d99e')
          +path('M317 136H431L419 195H329Z',pale)
          +repeat(3,i=>group(`translate(${340+34*i} ${i%2?54:77})`,path('M0 0Q-21 36 0 37Q21 36 0 0Z',sea)))
          +seed(347,150,-23,'#ede5ba')+seed(399,148,25,'#ede5ba')
          +path('M318 140q11 -8 22 0t22 0t22 0t22 0t22 0',none,sea,5)
          +dot(519,64,18,ochre,ink,2)
          +repeat(8,i=>group(`rotate(${i*45} 519 64)`,path('M519 36V29',none,clay,3)))
          +seed(495,155,17,ochre)+seed(545,157,-15,ochre)
          +['Pick','Pulp','Wash','Dry'].map((t,i)=>label(t,81+146*i,263)).join('')
          +repeat(3,i=>group(`translate(${154+i*146} 252)`,path('M-10 0H10M3 -7L10 0L3 7',none,clay,3)))
      }
    },
    'barranquilla/1': {
      after:1,anchor:'pivot',title:'Keeping the line together',
      alt:'Three dancers abreast make the same quarter turn. The outside arc is much longer than the inside one.',
      caption:'Each dot marks a beat. The gaps grow longer towards the outside of the bend.',
      draw:()=>{
        const dancer=(x,y,a,color)=>group(`translate(${x} ${y}) rotate(${a}) scale(.82)`,path('M-19 9Q-22 -13 0 -18Q22 -13 19 9L0 19Z',color)+dot(0,-2,8,paper,ink,2)+path('M-7 -26L0 -33L7 -26',none,ink,3))
        return path('M48 291V257A237 237 0 0 1 285 20H551V229H285A28 28 0 0 0 257 257V291Z','#ece2cb',none)
          +repeat(3,j=>group(`rotate(${(j+1)*22.5} 285 257)`,path('M59 257H248',none,'#a59c84',2)))
          +repeat(3,i=>{
            const r=76+i*65, color=[clay,sea,ink][i]
            return path(`M${285-r} 257A${r} ${r} 0 0 1 285 ${257-r}H492`,none,color,3,'stroke-dasharray="8 6"')
              +dancer(285-r,257,0,color)+dancer(490,257-r,90,color)
              +repeat(3,j=>dot(285-r*Math.cos((j+1)*Math.PI/8),257-r*Math.sin((j+1)*Math.PI/8),7,color,paper,2))
          })
      }
    },
    'guatape/3': {
      after:1,anchor:'peninsula',wide:true,title:'When a valley fills',
      alt:'Before flooding, a stream runs beside a spur. In the same view afterwards, the stream has become an inlet and the spur a peninsula.',
      caption:'The inlet follows the bed of the old stream. The ridge beside it now juts out into the reservoir.',
      draw:()=>repeat(2,i=>group('translate('+(25+i*294)+' 24)',path('M0 0H256V252H0Z','#e7dab3',none)
        +repeat(7,j=>path(`M0 ${12+j*8}Q${153-j*7} ${46+j*6} 71 90T0 ${184+j*8}M256 ${21+j*6}Q${61+j*12} 119 196 148Q250 159 256 ${241-j*6}`,none,'#a6a87c',2))
        +(i?path('M98 0C178 45 42 100 0 98V152C65 105 85 103 81 173C79 204 126 186 110 252H184Q192 218 151 174C127 142 184 174 256 193V167C85 115 148 83 256 48V19Q144 83 164 0Z',sea)
          :path('M124 0C164 76 41 74 119 173Q160 219 145 252M0 123Q55 109 96 87M256 178Q210 152 165 152L104 148M256 30L113 72',none,sea,5))
        +(i?leader(190,46,164,72)+label('Inlet',187,40)+leader(161,208,167,122)+label('Peninsula',158,230)
          :leader(184,43,161,57)+label('Stream',185,37)+leader(176,207,167,122)+label('Spur',176,230))))
    },
    'zipaquira/3': {
      after:1,anchor:'shallow pool',title:'The second cavern',
      alt:'A rock projection and its inverted image lie the same distance above and below a horizontal waterline.',
      caption:'The white line marks the water surface. The rock seems as far below it as the roof is high.',
      draw:()=>{
        const rock=path('M46 15H554V150H507L482 89L459 72L407 83L377 62L341 106L319 76L263 64L226 82L171 68L138 117L110 149H46Z',ink,none)
          +path('M91 125L143 46L205 24L118 33ZM257 32L352 38L340 87L324 64ZM409 68L468 42L528 104L482 35Z',sea,none)
          +path('M154 71L174 50L230 71L263 60L319 72L340 99L377 57L408 79L455 68',none,ochre,4)
        return path('M46 15H554V289H46Z','#f0c585',none)+rock
          +group('translate(0 304) scale(1 -1)',rock)
          +path('M46 152H554V289H46Z',sea,none,0,'opacity=".54"')
          +repeat(15,i=>path(`M${70+(i*109)%399} ${162+i*8}h${24+i%5*11}`,none,pale,2))
          +path('M27 152H573',none,paper,5)+path('M341 106V198',none,ink,2,'stroke-dasharray="6 5"')
          +leader(269,65,341,106)+label('Salt roof',196,72)
          +leader(277,238,341,198)+label('Reflection',185,248)
      }
    },
    'cuenca/4': {
      after:1,anchor:'crown',title:'From crown to brim',
      alt:'A single line points to the start of the weave at the centre of the crown. The rings widen towards the brim.',
      caption:'Turn the hat over. How many turns can you follow before the weave disappears into the sides of the crown?',
      draw:()=>ring(295,160,202,125,'#ddd1b8',none)+ring(288,150,202,125,ochre)
        +repeat(11,i=>ring(288,150,114+8*i,72+4.8*i,none,i%2?paper:'#ab723a',2))
        +repeat(108,i=>{
          const a=Math.PI*i/54
          return path(`M${288+114*Math.cos(a)} ${150+72*Math.sin(a)}L${288+200*Math.cos(a+.045)} ${150+124*Math.sin(a+.045)}`,none,'#a57541',1.4)
        })
        +ring(288,148,118,77,ink)+ring(288,139,112,72,'#f3d9a1')
        +repeat(13,i=>ring(288,139,6+8*i,4+5*i,none,'#a57541',2))
        +repeat(52,i=>{
          const a=Math.PI*i/26
          return path(`M${288+34*Math.cos(a)} ${139+22*Math.sin(a)}L${288+111*Math.cos(a+.1)} ${139+71*Math.sin(a+.1)}`,none,'#a57541',1.4)
        })+leader(109,49,288,139)+label('Start',67,53)
    },
    'quilotoa/0': {
      after:1,anchor:'far rim',title:'Reading the rim',
      alt:'A level strip of turquoise water lies below an uneven skyline of peaks and saddles.',
      caption:'The dip in the skyline is easy to miss until you judge its height against the water.',
      draw:()=>path('M29 16H571V249H29Z','#d4e4dc',none)
        +dot(202,67,31,'#ffecbc')
        +path('M29 112L63 94L90 99L122 72L179 94L203 81L236 94L264 68L278 71L318 53L377 84L444 101L514 70L571 89V211H29Z','#9fbcb3',none)
        +path('M29 193L87 72L137 95L173 76L241 129L309 83L319 89L399 28L440 69L475 55L571 180V260H29Z','#a7b49b')
        +path('M30 193L87 72L62 171L137 95L125 153L173 76L210 183L241 129L262 180L309 83L318 162L399 28L365 164L475 55L494 154L512 103L571 180V243H29Z','#627f68',none)
        +path('M29 215L123 173L210 182L350 168L421 152L571 202V234H29Z',ink,none)
        +path('M29 196H571L516 253H56Z',sea,none)
        +repeat(19,i=>path(`M${70+(i*67%400)} ${203+i*17%42}h${19+i%6*8}`,none,pale,2))
        +path('M29 152L99 212L250 252L339 243L440 213L571 136V272H29Z','#b87346')
        +path('M29 190L126 245L195 272H29ZM571 176L457 256L394 272H571Z','#855135',none)
        +repeat(9,i=>group(`translate(${50+i*10} ${229+i*1.9}) rotate(${-16+i*3})`,
          path('M0 26L-8 -7L0 8L4 -16L5 7L15 -6L5 25Z',i%2?ink:'#425b46',none)))
    }
  }
  Object.assign(entries,buildingPlates({path,group,repeat,dot,ring}))
  function render(id,reading='',atlasPath='design/guide/atlas.html'){
    const p=entries[id]
    if(!p)return ''
    // The sight may already include its blueprint beside a recorded passage.
    if(p.study&&reading.includes('data-study="'+p.study+'"'))return ''
    // Generate each marker and its explanation from the same row, in reading order.
    const key=p.key||[]
    const markers=key.map(([x,y,tx,ty],i)=>`<g data-marker="${i+1}">${marker(i+1,x,y,tx,ty)}</g>`).join('')
    const legend=key.length?'<ol>'+key.map(row=>'<li>'+escape(row[4])+'</li>').join('')+'</ol>':''
    const caption=p.caption?'<span class="plate-note">'+escape(p.caption)+'</span>':''
    const atlas=p.atlas?`<a class="drawing-atlas" href="${atlasPath}#${id.replace('/','-')}" target="_blank" rel="noopener">${escape(p.atlas)} ↗</a> · `:''
    const credit=p.source?`<small class="drawing-source">${atlas}<a target="_blank" rel="noopener noreferrer" href="${escape(p.source[1])}">${escape(p.source[0])} ↗</a></small>`:''
    const background=p.architecture?'':`<rect width="600" height="304" fill="${paper}"/>`
    return `<figure class="guide-plate"${p.study?` data-study="${p.study}"`:''}${p.wide?' data-wide':''}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 304" width="600" height="304" role="img" aria-label="${escape(p.alt)}" stroke-linejoin="${p.architecture?'miter':'round'}" stroke-linecap="${p.architecture?'butt':'round'}">${background}${p.draw()}${markers}</svg><figcaption><strong>${escape(p.title)}</strong> · Schematic${p.kind?' '+escape(p.kind.toLowerCase()):''}${caption}${legend}${credit}</figcaption></figure>`
  }
  return {entries,render}
})()
