// let scr = {
//     age: 12,
//     wt: 68,
//     ht: 180
// };


// let dest = Object.assign({},scr);

// scr.age = 90; 
// console.log(scr);
// console.log(dest);

// let dest = {...scr};

// scr.age = 90; 

// console.log(scr);
// console.log(dest);

// console.log(obj);

// obj.color = "White";

// console.log(obj);

let scr = {
    age: 12,
    wt: 68,
    ht: 180
};


let dest = {};

for(let key in scr){
    let newKey = key;
    let newValue = scr[key];

    dest[newKey] = newValue;
}
scr.age = 90; 

console.log(dest);

console.log(scr);


