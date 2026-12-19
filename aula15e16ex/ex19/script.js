let nlist = [];
let num = document.querySelector('input#txtnum')
let res1 = document.querySelector('#cxv')
let res2 = document.querySelector('#resp')


function isNumero(n){
  if(Number(n) >= 1 && Number(n) <= 100){
    return true
  } else {
    return false
  }
}

function inLista(n, l) {
  if(l.indexOf(Number(n)) != -1){
    return true
  } else {
    return false
  }
}

function adicionar(){
  if(isNumero(num.value) && !inLista(num.value, nlist)){
    nlist.push(Number(num.value))
    let item = document.createElement('option')
    item.text = `Valor ${num.value} adicionado`
    res1.appendChild(item)
    res2.innerHTML = ''
  } else {
    alert('Insira um valor válido ou que não esteja na lista!')
  }
  num.value = ''
  num.focus()
}

function mostrar(){
  if(nlist.length == 0) {
    alert('Adicione valores antes de finalizar!')
  } else {
    let maior = nlist[0]
    let menor = nlist[0]
    let soma = 0;

    for(let i in nlist){
      if(nlist[i] > maior){
        maior = nlist[i]
      }
      if(nlist[i] < menor){
        menor = nlist[i]
      }
      soma += nlist[i]
    }
    res2.innerHTML = ''
    res2.innerHTML += `<p>Ao todo temos ${nlist.length} números cadastrados</p>`
    res2.innerHTML += `<p>O maior valor informado foi de ${maior}</p>`
    res2.innerHTML += `<p>O menor valor informado foi de ${menor}</p>`
    res2.innerHTML += `<p>Somando todos os valores, temos ${soma}</p>`
    res2.innerHTML += `<p>A média dos valores digitados é ${soma/nlist.length}</p>`
    }
}