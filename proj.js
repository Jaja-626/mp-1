function helper(answer){
    if(answer < 0){
        document.getElementById("output").style.color = "red";
    } else {
        document.getElementById("output").style.color = "black";
    }

    document.getElementById("output").innerHTML =
        "The answer is: " + answer;
}

function addition(){
    let first = Number(document.getElementById("first").value);
    let second = Number(document.getElementById("second").value);
    helper(first + second);
}

function subtraction(){
    let first = Number(document.getElementById("first").value);
    let second = Number(document.getElementById("second").value);
    helper(first - second);
}

function multiplication(){
    let first = Number(document.getElementById("first").value);
    let second = Number(document.getElementById("second").value);
    helper(first * second);
}

function division(){
    let first = Number(document.getElementById("first").value);
    let second = Number(document.getElementById("second").value);
    helper(first / second);
}

function power(){
    let first = Number(document.getElementById("first").value);
    let second = Number(document.getElementById("second").value);
    if(second == 0){
        helper(1);
    } else {
        let result = first;
        for(let i = 1; i < second; i++){
            result = result * first;
        }
        helper(result);
    }
}

function clearFields(){
    document.getElementById("first").value = "";
    document.getElementById("second").value = "";
    document.getElementById("output").innerHTML = "";
}
