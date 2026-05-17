
const form = document.querySelector('.forms-caderno form');
const titulo = document.getElementById('title');
const conteudo = document.getElementById('content');


const artesPublicadas = document.querySelector('.artes-publicadas');
let artesList = document.getElementById('artesList');

if (!artesList) {
    artesList = document.createElement('div');
    artesList.id = 'artesList';
    
    
    const artesExistentes = artesPublicadas.querySelectorAll('.arte');
    artesExistentes.forEach(arte => artesList.appendChild(arte));
    
    artesPublicadas.appendChild(artesList);
}

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if(titulo.value && conteudo.value) {
        const novaArte = document.createElement('div');
        novaArte.className = 'arte';
        novaArte.innerHTML = `<h3>${titulo.value}</h3><p>${conteudo.value}</p>`;
        artesList.insertBefore(novaArte, artesList.firstChild);
        
        titulo.value = '';
        conteudo.value = '';
    } else {
        alert('Preencha todos os campos!');
    }
});