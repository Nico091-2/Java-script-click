let nameText = document.querySelector('#text');
let nameButton = document.querySelector('#nameButton');

nameButton.addEventListener("click", changeName);
        
function changeName() {
    nameText.innerHTML("Clicked!");
}