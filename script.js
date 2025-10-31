 function oblicz() {
    debugger
      let kg = Number(document.getElementById("kg").value);
      let cm = Number(document.getElementById("cm").value);
      let m = cm / 100;

      if (kg < 0 || m < 0) {
              document.getElementById("wynik").innerHTML = 'Wprowadź poprawne dane!';
              wynik.style.color = "red";
      } 
      else
      if (kg == 0 || m == 0) {
        document.getElementById("wynik").innerHTML = 'Ty głuptasie ^_o!';
        wynik.style.color = "pink" ;
      } else {
        let x = kg / (m*m)
        document.getElementById("wynik").innerHTML = 'Twoje BMI wynosi: ' + x;
        wynik.style.color = "#008000";
      }  
      
    }
    checkBtn = document.getElementById('obliczBtn');
    checkBtn.addEventListener("click", oblicz);
