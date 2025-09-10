// let myDiv= document.querySelector('#myDiv');

// let newElement = document.createElement('span');

// newElement.textContent = "Hritik Dubey";

// myDiv.insertAdjacentElement("afterend",newElement);


//remove

// let newParent = document.querySelector('#myDiv');



let newChild = document.querySelector('#fpara'); // Select the child element with the ID 'fpara'

let newParent = newChild.parentNode; // Get the parent node of 'newChild'

newParent.removeChild(newChild); // Remove 'newChild' from 'newParent'
