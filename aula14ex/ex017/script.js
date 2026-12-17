function contar(){
  let ini = document.getElementById('n1')
  let fim = document.getElementById('n2')
  let cont = document.getElementById('c')
  let res = document.getElementById('res')
  let n1 = Number(ini.value)
  let n2 = Number(fim.value)
  let c = Number(cont.value)
  let i;
  if(ini.value === ''){
    res.innerHTML = `<p>Impossível contar! </p>`
  } else if(cont.value == 0){
    alert('Passo inválido! Considerando PASSO 1')
    res.innerHTML = `<p>Contando: </p>`
    for(i=n1;i<n2;i++){
      res.innerHTML += `${i} 👉`
    }
    res.innerHTML += `🏁`
  } else {
    res.innerHTML = `<p>Contando: </p>`
    for(i=n1;i<n2;i+=c){
      res.innerHTML += `${i} 👉`
    }
    res.innerHTML += `🏁`
    console.log(i)
  }
}