
class Human {
    //property
    age;
    #wt = 80;
    ht = 180;

    constructor(newAge, newWeight,newheight){
        this.age = newAge;
        this.#wt = newWeight;
        this.ht = newheight;
    }

    get Weight(){
        return this.#wt;
    }
    set modified(val){
        this.#wt = val;
    }

    //behaviour

    walking(){
        console.log("I'm walking", this.#wt);
    }

    running(){
        console.log("I'm running");
    }
}

let object = new Human(22,65,900);
console.log(object.Weight);
// object.modified = 100;
object.walking();
