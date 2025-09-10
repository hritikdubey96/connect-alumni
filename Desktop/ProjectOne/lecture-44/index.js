// let obj = {
//     name: "Love",
//     age: 20,
//     wight: 60,
//     height: "6 ft 1 inch",
//     greet: function(){
//         console.log("Hello");
//     }

// };

// for(let key in obj){
//     console.log(key, " ", obj[key]);
// }
// let array = [20,30,40];
// for(let val of array){
//     console.log(val);
// }

// let fullName = "Hritik";

// for(let value of fullName){
//     console.log(value);
//}


// // console.log(obj);
// // obj.greet();
// // console.log(typeof(obj));

// // let obj2 = obj;

// // console.log(obj2);

// //Creation of array

// let arr = [1,2,3,4,5];
// console.log(arr);
// // console.log(typeof(arr));

// //Array constructor

// let brr = new Array('love',1,true);
// brr.push('Hritik');
// brr.pop();

// brr.shift();
// brr.unshift("love");
// brr.push(20);
// brr.push(40);
// brr.push(70);

// console.log(brr.slice(2,4)) ;

// console.log(brr); 

// brr.splice(1,2,'Dubey');
// // console.log(typeof(brr));

// console.log(brr);

// let arr = [10,20,30,11,21,44,51];

// let ansArray = arr. map((number) =>{
//     return number*number;
// });

// console.log(ansArray);

// let evenArray = arr.filter((number) =>{
//     if(number%2 == 0){
//         return true;
//     } else{
//         return false;
//     }
// });

// console.log(evenArray);


// let array = [10,20,30,40];

// let ans =   array.reduce((acc,curr) => {
//     return acc + curr;
// }, 0);

// console.log(ans);

// let arr = [10,20,30];

// let length = arr.length;
// console.log("Length: ", length); 

// arr.forEach ((value,index) =>{
//     console.log("Number: ", value, "Index: ", index);
// });
// //traditional for loop

// for(let index = 0; index < length; index++){
//     console.log( "Value: ", arr[index], "Index: ", index);
// }


let arr = [10,20,30,40,50];

function getSum(arr){
    // let len = arr.length;
    // let sum = 0;

    // for(let index = 0; index < len; index++){
    //     sum = sum + arr[index];
    // }

    // return sum;

    let sum = 0;
    arr.forEach((value) =>{
        sum = sum + value;
    });
    return sum;
}
let totalSum = getSum(arr);
console.log(totalSum);

