
//compile time error

// console.log(1; // syntax error

//run time error
//reference error 
// console.log(x);



try{
    console.log("TRY BLOCK START HERE");
    console.log(x);
    console.log("I'm Hritik Dubey from Navi Mumbai")
}
catch(err){
    // define karte h ki error ke sath kya karna chahte hain
    //retyry logic //feallback mechanism //logging //custom error
    console.log("I  AM INSIDE CATCH BLOCK");
    console.log("Your erroe is here",err);

}
finally{
    console.log("I willl run everytime, as i am finally block");
}
console.log(x);