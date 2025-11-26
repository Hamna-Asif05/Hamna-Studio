// Login Function
function openLogin() {
    let email = prompt("Hamna Studio mein Login karein.\nApna Email likhein:");
    if (email) {
        alert("Welcome back, " + email + "! Aap safalta se login ho gaye hain.");
    }
}

// Cart Function
function showCart() {
    alert("Aapka Cart abhi khaali hai! Kuch khareedein.");
}

// Add to Cart Logic
function addToCart(item) {
    alert("Great Choice! '" + item + "' ko cart mein daal diya gaya hai.");
}

// Subscribe Function
function subscribeUser() {
    let emailInput = document.getElementById("emailInput");
    if (emailInput.value === "") {
        alert("Baraaye meharbani apna email likhein!");
    } else {
        alert("Shukriya! Ab aapko Hamna Studio ki taraf se latest updates milengi email: " + emailInput.value + " par.");
        emailInput.value = ""; // Input clear kar dega
    }
}
// =========================================
// FILTER FUNCTIONALITY (Sub-folders ka kaam)
// =========================================

// Shuru mein 'all' products dikhao
filterSelection("all");

function filterSelection(c) {
  var x, i;
  // HTML se saare product cards uthao jinki class 'column' hai
  x = document.getElementsByClassName("column");
  
  // Agar 'all' select kiya hai to c ko khali kar do taake sab dikhein
  if (c == "all") c = "";
  
  // Loop chalao har product par
  for (i = 0; i < x.length; i++) {
    // Pehle sabse 'show' class hatao (sabko chupao)
    w3RemoveClass(x[i], "show");
    // Agar product ka data-category button se match kare, to usay dikhao
    if (x[i].getAttribute('data-category').indexOf(c) > -1) {
      w3AddClass(x[i], "show");
    }
  }
}

// Product ko dikhane wali helper function
function w3AddClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    if (arr1.indexOf(arr2[i]) == -1) {element.className += " " + arr2[i];}
  }
  // Agar product hidden hai to usay flex karke wapis dikhao
  if(element.style.display === "none") {
      element.style.display = "block"; 
  }
}

// Product ko chupane wali helper function
function w3RemoveClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    while (arr1.indexOf(arr2[i]) > -1) {
      arr1.splice(arr1.indexOf(arr2[i]), 1);     
    }
  }
  element.className = arr1.join(" ");
   // Product ko screen se gayab kar do
  element.style.display = "none";
}

// Buttons ko 'active' (pink) karne ka code
var btnContainer = document.querySelector(".filter-container");
var btns = btnContainer.getElementsByClassName("filter-btn");
for (var i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function(){
    var current = document.getElementsByClassName("active");
    current[0].className = current[0].className.replace(" active", "");
    this.className += " active";
  });
}