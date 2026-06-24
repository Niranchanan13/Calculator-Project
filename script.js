function appendValue(value) {
    let display=document.getElementById("display");
    display.value += value;
    }
   

function clearDisplay() {
    document.getElementById("display").value="";
}
function backspace(){
    let display=document.getElementById("display");
    display.value=display.value.slice(0,-1);
}

function calculate() {
    let display=document.getElementById("display");
    let expression=display.value;

    try{
        expression=expression.replace(/(\d+)%/g,"($1/100)");

        let result= eval(expression);
        display.value=result;
    }catch{
        display.value="Error";
    }
}