
const hero = {
    name: "Sariel Nailo",
    age: 33,
    type: "Ladino",
    subclass: "Arcane Trickster",
    origin: "Half Elf" 
}

class Hero {

  constructor(name, age, type, subclass, origin) {
    this.name = name;
    this.age = age;
    this.type = type;
    this.subclass = subclass;
    this.origin = origin;
  }

  toAttack() {
    let attack = ""
    if (this.type == "Mago") { 
        attack = "magia"
    } else if (this.type == "Guerreiro") {
        attack = "espada"
    } else if (this.type == "Monge") {
        attack = "artes marciais"
    } else if (this.type == "Ninja") {
        attack = "shuriken"
    } else {
        attack = "adaga"
    }
    console.log(`O ${this.type} atacou usando ${attack}`)
  }
}

const heroName = hero.name;
const age = hero.age;
const type = hero.type;
const subclass = hero.subclass;
const heroOrigin = hero.origin; 

const personalizedHero = new Hero (heroName, age, type, subclass, heroOrigin);

personalizedHero.toAttack();
