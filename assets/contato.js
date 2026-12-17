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
    const result=[];
    for(const support of [false,true]){
      const selected=support?(org.destinoSuporte||'deyvid'):(org.destinoCompra||'bruno');
      const key=team?id:(Object.hasOwn(people,selected)?selected:'empresa');
      const to=config[key]||{}, name=people[key]?.[0]||'BCOS TECH';
      const wa=number(to.whatsapp)||number(org.whatsapp);
      const mail=email(to.email)||email(org.email);
      const field=support?'mensagemSuporte':'mensagem';
      const msg=person[field]?.replaceAll('{nome}',name)||('Olá, '+name+'! '+(support?
        'Já sou cliente da BCOS TECH e preciso de suporte com meu projeto. Posso explicar o que aconteceu?':
        'Vim pelo site da BCOS TECH e gostaria de contratar um serviço. Podemos conversar sobre opções, prazos e orçamento?'));
      const label=support?'Suporte':'Comprar';
      const subject=(support?'Solicitação de suporte':'Pedido de orçamento')+' | BCOS TECH'+(key==='empresa'?'':' | '+name);
      if(wa)result.push([label+' · WhatsApp','https://wa.me/'+wa+'?text='+encodeURIComponent(msg),name]);
      if(mail)result.push([label+' · E-mail','mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg),name]);
    }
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
    for(const [label,href,recipient] of links){
      const a=document.createElement('a');
      a.className='button interactive channel';
      a.href=href;
      a.textContent=label;
      a.setAttribute('aria-label',label+' · '+(recipient||people[id]?.[0]||'BCOS TECH'));
      if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}
      const icon=document.createElement('span');
      icon.setAttribute('aria-hidden','true');icon.textContent='↗';a.append(icon);
      slot.append(a);
    }
    if(id==='empresa'&&org.mensagemRedes&&['instagram','linkedin','github'].some(k=>bcosChannels().link(org[k]))){
      const copy=document.createElement('button');
      copy.type='button';copy.className='button interactive channel';
      copy.textContent='Copiar mensagem para redes sociais';
      const status=document.createElement('span');status.setAttribute('role','status');
      copy.addEventListener('click',async()=>{
        try{await navigator.clipboard.writeText(org.mensagemRedes);status.textContent='Mensagem copiada. Cole na conversa da rede escolhida.'}
        catch{status.textContent='Selecione e copie o texto a seguir. '+org.mensagemRedes}
      });
      slot.append(copy,status);
    }
  }
  const note=document.querySelector('[data-no-contact]');
  if(note)note.hidden=any;
}
showBCOS(window.BCOS_CONFIG||{});
