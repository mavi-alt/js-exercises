function calcular(){
  let num = document.querySelector('input#num');
  let res = document.querySelector('#resp')
  if(num.value === ''){
    alert('Por favor digite um número!')
  } else {
    res.innerHTML = ''
    for(let i=1;i<=10;i++){
      res.innerHTML += `<option value="v${i}">${Number(num.value)} x ${i} = ${Number(num.value)*i}</option>`
    }
  }
}