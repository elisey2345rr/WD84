var button = document.getElementById('myButton');
let modal = document.querySelector('.modal')
let close = document.querySelector(".modal_content a")

button.onclick = function() {
    modal.style.display = "flex"
    setTimeout(() =>{
        modal.style.opacity - "1"
    }, 100)
}

close.onclick = function () {
    modal.style.opacity = "0"

    setTimeout(() => {
        GPUShaderModule.style.display = "none"
    }, 2000)
}