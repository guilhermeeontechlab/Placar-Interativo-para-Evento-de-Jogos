document.addEventListener('DOMContentLoaded', () => {
    const btnAddPontoTime1 = document.getElementById('btn-add-pontotime1');
    const btnAddPontoTime2 = document.getElementById('btn-add-pontotime2');
    const pontosTime1 = document.getElementById('pontos-time1');
    const pontosTime2 = document.getElementById('pontos-time2');

    btnAddPontoTime1.addEventListener('click', () => {
        pontosTime1.textContent = parseInt(pontosTime1.textContent) + 1;
        alert('Ponto adicionado para o time 1');
    });

    btnAddPontoTime2.addEventListener('click', () => {
        pontosTime2.textContent = parseInt(pontosTime2.textContent) + 1;
        alert('Ponto adicionado para o time 2');
    });
});
