function carregar(){
  let msg = document.getElementById('msg');
  let img = document.getElementById('imagem');
  let sdc = document.getElementById('sdc')
  let hora = new Date().getHours();
  let min = new Date().getMinutes();
  msg.innerHTML = `Agora são ${hora}h ${min}min`;
  if(hora >= 0 && hora < 12){
    img.src = 'fotomanha.png';
    document.body.style.background = '#d69d53';
    sdc.innerHTML = 'Bom dia!'
  } else if (hora >= 12 && hora < 18){
    img.src = 'fototarde.png';
    document.body.style.background = '#773f28';
    sdc.innerHTML = 'Boa tarde!'
  } else {
    img.src = 'fotonoite.png';
    document.body.style.background = '#3f2c25';
    sdc.innerHTML = 'Boa noite!'
  }
}