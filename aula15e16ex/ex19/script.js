let nlist = [];
let num = document.querySelector('#txtnum')
 let res2 = document.querySelector('#resp')

function adicionar(){
  let n = Number(num.value);
  let res1 = document.querySelector('#cxv')
  if(n !== 0){
      if(nlist.indexOf(n) === -1) {
        nlist.push(n)
        if(res1.classList != 'ativo'){
          res1.classList += 'ativo'
        }
        for(let i=n;i<n+1;i++){
          res1.innerHTML += `<option value="v${i}">Valor ${n} adicionado</option>`
        }
      } else {
        alert('Número já inserido, tente outro')
      }
  } else {
    alert('Insira um valor válido')
  }
  console.log(nlist)
}

function mostrar(){
  let maior = nlist[0]
  let menor = nlist[0]
  let soma = 0;

  for(let i=0;i<nlist.length;i++){
    if(nlist[i] > maior){
      maior = nlist[i]
    } else if(nlist[i] < menor){
      menor = nlist[i]
    }
    soma += nlist[i]
  }
  res2.innerHTML += `<p>Ao todo temos ${nlist.length} números cadastrados</p>`
  res2.innerHTML += `<p>O maior valor informado foi de ${maior}</p>`
  res2.innerHTML += `<p>O menor valor informado foi de ${menor}</p>`
  res2.innerHTML += `<p>Somando todos os valores, temos ${soma}</p>`
  res2.innerHTML += `<p>A média dos valores digitados é ${soma/nlist.length}</p>`
}

num.addEventListener("click", () => {
  res2.innerHTML = ""
})