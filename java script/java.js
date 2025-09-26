function calculoIMC(){

const peso = parseFloat(document.getElementById("Peso").value);

const altura = parseFloat(document.getElementById("Altura").value);

if (peso > 0 && altura > 0) {
    const imc = (peso/(Math.pow(altura, 2))).toFixed(2);

    let clasi = "";

    if (imc < 18.5) {
      clasi= "Estas Flaco, positivo para veneco";
    } else if (imc < 24.9) {
      clasi = "Estas melo";
    } else if (imc < 29.9) {
      clasi= "Estas un suave gordo";
    } else {
      clasi = "Estas gordisimo, te metes en todo, menos en el gym";
    }

    alert('Tu IMC es '+imc+ ' '+clasi);   
    }
    else{
        alert('Ingrese valores Validos');
    }
}