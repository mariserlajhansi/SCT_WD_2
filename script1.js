let display = document.getElementById("display");

// Add Values

function appendValue(value){

  display.value += value;
}

// Clear Display

function clearDisplay(){

  display.value = "";
}

// Delete Last Character

function deleteLast(){

  display.value = display.value.slice(0,-1);
}

// Calculate Result

function calculate(){

  try{

    display.value = eval(display.value);

  }

  catch(error){

    display.value = "Error";
  }
}

// Keyboard Input Support

document.addEventListener("keydown", function(event){

  const key = event.key;

  // Numbers and Operators

  if(
    (key >= '0' && key <= '9') ||
    key === '+' ||
    key === '-' ||
    key === '*' ||
    key === '/' ||
    key === '.'
  ){

    appendValue(key);
  }

  // Enter Key

  else if(key === "Enter"){

    calculate();
  }

  // Backspace Key

  else if(key === "Backspace"){

    deleteLast();
  }

  // Escape Key

  else if(key === "Escape"){

    clearDisplay();
  }
});