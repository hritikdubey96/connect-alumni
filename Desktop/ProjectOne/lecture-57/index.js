function outerFunction() {
    let name = "Hritik";

    function innerFunction() {
        console.log(name); // Inner function has access to outerVariable
    }

    return innerFunction; // Returning the inner function
}

const myClosure = outerFunction(); // outerFunction executes and returns innerFunction
myClosure();


