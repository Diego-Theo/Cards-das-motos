import {motos} from "./array.js"


const elGrid = document.querySelector('#grid-cards')


let totalMotos = 0;
let maisCara = motos[0];
let maiorAutonomia = motos[0];
motos.forEach(moto => {
   
    elGrid.innerHTML += `
   
        <div class"col">    
            <div class="card my-3">
                <div class="card-body">
                <p class="text-marca text-danger">${moto.marca} - ${moto.modelo}</p>
                    <div class="card-text">
                        <p>Ano: ${moto.ano_fabricacao}</p>
                        <p>Km rodados: ${moto.km_rodados_mes}</p>
                        <p>Carga total: ${moto.tempo_carregamento}</p>
                        <p>Autonomia ${moto.autonomia}</p>
                    </div>
                <h3 class="text-center text-danger">${moto.preco.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}</h3>
                </div>
            </div>
        </div>
    `
    totalMotos++;


    if(moto.preco > maisCara.preco){
        maisCara = moto
       
    }


    if(moto.autonomia>maiorAutonomia.autonomia){
        maiorAutonomia = moto
    }
});






document.querySelector('#totalMotos').textContent = totalMotos
document.querySelector('#maisCara').textContent = `${maisCara.modelo} - ${maisCara.preco.toLocaleString('pt-BR', {style: "currency", currency:'BRL'})}`
document.querySelector('#maiorAutonomia').textContent = `${maiorAutonomia.modelo} - ${maiorAutonomia.autonomia}Km`


