function contar(){
  let ini = document.getElementById('n1')
  let fim = document.getElementById('n2')
  let passo = document.getElementById('c')
  let res = document.getElementById('res')
  let n1 = Number(ini.value)
  let n2 = Number(fim.value)
  let cont = Number(passo.value)
  if(ini.value === '' || fim.value === '' || passo.value === ''){
    res.innerHTML = `Impossível contar!`
  } else {
      if(cont == 0){ //caso digite 0
        alert('Passo inválido! Considerando PASSO 1')
        cont=1
      }
      if (n1>n2){ //decrescente
        res.innerHTML = `Contando: <br>`
        for(let i=n1;i>=n2;i-=cont){
          res.innerHTML += `${i} 👉`
        }
      } else { //crescente
        res.innerHTML = `Contando: <br>`
        for(let i=n1;i<=n2;i+=cont){
          res.innerHTML += `${i} 👉`
        }
      }
   res.innerHTML += `🏁`
  }
}