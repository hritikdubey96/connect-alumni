

function sayName(myName = "Hritik Dubey"){
    console.log("My nane is: ", myName);
}

sayName("love");

function sayFullName(firstName, lastName = firstName.toUpperCase()){
    console.log("My full name is: ",firstName,lastName);
}

sayFullName("Hritik");