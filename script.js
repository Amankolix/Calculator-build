 document.getElementById("display");


function appendTwoDisplay(input){
    display.value += input;
}



function  clearDisplay(){

    display.value = "";

}

function calculate() {
    try{
        display.value = eval(display.value); // eval calculate tha value 
    }
    catch(error){
        display.value = "Error"
    }
 
}