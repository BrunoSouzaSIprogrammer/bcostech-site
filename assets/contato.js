/* BCOS TECH • canais comerciais. O editor e o site usam as mesmas regras. */
function bcosChannels(){
  const people = {
    bruno:['Bruno','Projetos e reuniões'], kessia:['Kessia','Finanças e administração'],
    deyvid:['Deyvid','Desenvolvimento e suporte'], liandra:['Liandra','Marketing e tráfego pago']
  };
  function number(v){
    let n=String(v||'').trim();
    if(!/^[+]?[(\d][\d() .-]+$/.test(n))return '';
    n=n.replace(/\D/g,'');
    if(n.length<=11)n='55'+n;
    return /^55[1-9]\d(?:9\d{8}|[2-5]\d{7})$/.test(n)?n:'';
  }
  function email(v){
    return /^[\w.+-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i.test(v||'')?v:'';
  }
  function link(v){
    if(!/^https:\/\//i.test(v||'')||/[\s\\]/.test(v))return '';
    try{let u=new URL(v);return u.username||u.password||!u.hostname.includes('.')?'':u.href}catch{return ''}
  }
  function routes(config,id){
    const team=id!=='empresa', person=config[id]||{},org=config.empresa||{};
    const name=team?people[id][0]:'BCOS TECH';
    const result=[];
    let wa=number(person.whatsapp||org.whatsapp);
    let mail=email(person.email||org.email);
    const msg=person.mensagem||(team?'Olá, BCOS TECH! Gostaria de falar com '+name+' sobre '+people[id][1].toLowerCase()+'.':'Olá, BCOS TECH! Vim pelo site e gostaria de conversar com a equipe.');
    if(wa)result.push(['WhatsApp','https://wa.me/'+wa+'?text='+encodeURIComponent(msg)]);
    if(mail)result.push(['E-mail','mailto:'+mail+'?subject='+encodeURIComponent('Contato pelo site | '+name)+'&body='+encodeURIComponent(msg)]);
    if(['bruno','deyvid','empresa'].includes(id)&&number(person.telefone))result.push(['Ligar','tel:+'+number(person.telefone)]);
    if(link(person.link))result.push([person.rotulo||'Link profissional',link(person.link)]);
    if(!team)for(const [field,label] of [['instagram','Instagram'],['linkedin','LinkedIn'],['github','GitHub']]){
      if(link(org[field]))result.push([label,link(org[field])]);
    }
    return result;
  }
  return {people,number,email,link,routes};
}
function showBCOS(config){
  const {people,routes}=bcosChannels();
  const txt=(q,v)=>{if(v)for(const el of document.querySelectorAll(q))el.textContent=v};
  const org=config.empresa||{};
  txt('[data-tagline]',org.slogan);txt('[data-introduction]',org.apresentacao);txt('[data-hours]',org.horario);
  for(const id of Object.keys(people)){
    txt('[data-role="'+id+'"]',config[id]?.funcao);
    txt('[data-bio="'+id+'"]',config[id]?.bio);
  }
  let any=false;
  for(const slot of document.querySelectorAll('[data-channels]')){
    const id=slot.dataset.channels;
    const links=routes(config,id);
    slot.replaceChildren();
    slot.hidden=!links.length;
    if(links.length)any=true;
    for(const [label,href] of links){
      const a=document.createElement('a');
      a.className='button interactive channel';
      a.href=href;
      a.textContent=label;
      a.setAttribute('aria-label',label+' · '+(people[id]?.[0]||'BCOS TECH'));
      if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}
      const icon=document.createElement('span');
      icon.setAttribute('aria-hidden','true');icon.textContent='↗';a.append(icon);
      slot.append(a);
    }
  }
  const note=document.querySelector('[data-no-contact]');
  if(note)note.hidden=any;
}
showBCOS(window.BCOS_CONFIG||{});
