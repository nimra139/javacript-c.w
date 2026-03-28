alert("welcome to our website")
function popup(message){
    alert(message)
}
function deleteRow(button){
    button.clossest("tr").remove()
}

let count = 0;
function updateDisplay(){
    document.getElementById("counter").innerText = count;
}

function increase(){
    count++;
    updateDisplay();
}

function decrease(){
    count--;
    updateDisplay();
}