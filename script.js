let clock = document.getElementById("clock")
let myBTN = document.getElementById("myBTN")
let numberam = 0
let minuteam = 0
function START() {
    clock.textContent = `00:${minuteam.toString().padStart(2,0)}:${numberam.toString().padStart(2,0)}`
    numberam++
    return clock
    
}