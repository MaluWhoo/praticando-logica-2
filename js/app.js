// let alterarStatus;

function alterarStatus(id){
    let clicado = document.getElementById(`game-${id}`);
    // o . diz que é uma classe
    let img = clicado.querySelector('.dashboard__item__img');
    let botao = clicado.querySelector('.dashboard__item__button');

    //let NomeJogo = clicado.querySelector('.dashboard__item__name');
    //alert(NomeJogo.textContent);

    if (img.classList.contains('dashboard__item__img--rented')){
        img.classList.remove('dashboard__item__img--rented');
        botao.classList.remove('dashboard__item__button--return');
        botao.textContent = 'Alugar';
    } else {
        img.classList.add('dashboard__item__img--rented');
        botao.classList.add('dashboard__item__button--return');
        botao.textContent = 'Devolver';
    }
}