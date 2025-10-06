let input = document.querySelector("#input");
let button = document.querySelector("#button");
let output = document.querySelector("#output");

button.addEventListener("click", function(){
    let operation = input.value
    let components = operation.split(' ')
    
    let result
    if(components.length === 3){
        let [num1, operator, num2] = components
        switch(operator){
            case '+':
                result = parseFloat(num1) + parseFloat(num2)
                break
            case '-':
                result = parseFloat(num1) - parseFloat(num2)
                break
            case '*':
                result = parseFloat(num1) * parseFloat(num2)
                break
            case '/':
                if(parseFloat(num2) === 0){
                    output.textContent = "Error: División por cero"
                }else{
                    result = parseFloat(num1) / parseFloat(num2)
                }
                break
            case 'sen':
                result = Math.sin(parseFloat(num2))
                break
            default:
                output.textContent = "Error: Operador no válido"
                return
        }
        output.textContent = "Resultado: " + result.toFixed(2)
    }
    else{
        output.textContent = "Error: Operación no válida"
    }
})