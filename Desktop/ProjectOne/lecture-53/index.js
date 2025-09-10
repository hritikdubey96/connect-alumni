

// function changeText(event){
//     console.log(event);
//     let fpara = document.getElementById('fpara');
//     fpara.textContent = "Hello Hritik"
// }

// let fpara = document.getElementById('fpara');

// fpara.addEventListener('click', changeText);

// function changeText(event){
//     event.preventDefault();
//     let anchorElement = document.getElementById('fanchor');
//     anchorElement.textContent = "click done bhai"
// }

// let anchorElement = document.getElementById('fanchor');

// anchorElement.addEventListener('click',changeText);

// let paras = document.querySelectorAll('p');

function alertPara(event){

    if(event.target.nodeName === 'SPAN'){
        alert("You have click on para: " + event.target.textContent
        ); 
    }
   
}

// for(let i = 0; i < paras.length; i++){
//     let para = paras[i];
//     para.addEventListener('click', alertPara);
// }

let mydiv = document.querySelectorAll('wrapper');

document.addEventListener('click', alertPara);