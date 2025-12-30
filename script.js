


let homeCount = document.getElementById("home")
let guestCount = document.getElementById("guest")

function increment1(who){
    
    if(who == "home"){
        let count = homeCount.textContent
        homeCount.textContent = parseInt(count) + 1
    } else {
        let count = guestCount.textContent
        guestCount.textContent = parseInt(count) + 1
    }
}
function increment2(who){
    if(who == "home"){
        let count = homeCount.textContent
        homeCount.textContent = parseInt(count) + 2
    } else {
        let count = guestCount.textContent
        guestCount.textContent = parseInt(count) + 2
    }
}
function increment3(who){
    if(who == "home"){
        let count = homeCount.textContent
        homeCount.textContent = parseInt(count) + 3
    } else {
        let count = guestCount.textContent
        guestCount.textContent = parseInt(count) + 3
    }
}

function newGame(){
    homeCount.textContent = 0
    guestCount.textContent = 0
}


function setLeader(){
    if(homeCount.textContent > guestCount.textContent){
        homeCount.classList.add("highlight")
        guestCount.classList.remove("highlight")
    } else if(guestCount.textContent > homeCount.textContent){
        guestCount.classList.add("highlight")
        homeCount.classList.remove("highlight")
    } else {
        homeCount.classList.remove("highlight",)
        guestCount.classList.remove("highlight",)
    }

}
