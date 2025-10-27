let onBtn = document.querySelector('.onBtn');
let offBtn = document.querySelector('.offBtn');
let blub = document.querySelector('.blub');

function turnOnBlub(){
    blub.src = "./assect/img/on.png ";
}

function turnOffBlub(){
    blub.src = "./assect/img/off.png";
}

onBtn.addEventListener("click", turnOnBlub);
offBtn.addEventListener("click", turnOffBlub);