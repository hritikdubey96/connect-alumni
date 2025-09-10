

// let firstPromise = new Promise( (resolve, reject) =>{
//     setTimeout(function sayMyName() {
//         console.log("My name is hritik Dubey")
//     }, 10000);
//     resolve(1);
// });


// let promise1 = new Promise ((resolve, reject)=>{
//     let success = true;
//     if(success){
//         resolve("Promise fulfilled");
//     }
//     else{
//         reject("Promise Rejected");
//     }
// });

// promise1.then((message)=>{
//     console.log("Then ka message is "+message);
// }).catch((error)=>{
//     console.log("Error: "+error)
// })

// let promise1 = new Promise ((resolve, reject)=>{
//     let success = true;
//     if(success){
//         resolve(10);
//     }
//     else{
//         reject("Promise Rejected");
//     }
// });

// promise1.then((message)=>{
//     console.log("First msg: "+message);
//     return 20;
// }).then((message) =>{
//     console.log("Second msg: " +message)
//     return 30;
// }).then((message)=>{
//     console.log("Third msg: "+message)
// }).finally((message)=>{
//     console.log("Main to finally wala block hu m to pakka chaluga")
// })


let promise1 = new Promise((resolve, reject)=>{
    setTimeout(resolve, 1000, "First");
})
let promise2 = new Promise((resolve, reject)=>{
    setTimeout(resolve, 2000, "Second");
})
let promise3 = new Promise((resolve, reject)=>{
    setTimeout(resolve, 3000, "Third");
})

Promise.all([promise1,promise2,promise3])
.then ((values)=>{
    console.log(values);
})

let p1 = new Promise((resolve, reject) =>{
    setTimeout(resolve,0,"Task 1 is done!")
})
p1.then((messase)=>{
    console.log(messase);
})