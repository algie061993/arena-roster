// 1. Base Constructor
function Character(name, hp){
    // TODO: Guard against calling Character without `new` using `new.target`
    this.name = name;
    this.hp = hp;
}

//TODO: Add a shared method `status()` on Character.prototype the returns
//e.g. `${this.name} (${this.hp} HP)`

Character.prototype.status = function{
    //Your code here
}


// 2. Hero Constructor (inherits from Character)

function Hero(name, hp, role){
    //TODO: Guard with `new.terget`
    //TODO: Call `Charcter.call(this, name, hp)` so `this.name` and `this.hp` are 
    this.role = role;
}