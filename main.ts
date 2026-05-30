import { Unit } from "./Unit";
import { Warrior } from "./Warrior";
import { Archer } from "./Archer";
import { Wizard } from "./Wizard";
import { Fire } from "./Fire";
import { Frost } from "./Frost";
import { Poison } from "./Poison";
type UnitType = "warrior" | "archer" | "wizard";
type SubType = "fire" | "frost" | "poison" | "none";

function randomPick<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createBaseUnit(type: UnitType): Unit {
    switch (type) {
        case "warrior":
            return new Warrior();
        case "archer":
            return new Archer();
        case "wizard":
            return new Wizard();
        default:
            throw new Error(`Неизвестный тип юнита: ${type}`);
    }
}

function applySubType(unit: Unit, subType: SubType): Unit {
    switch (subType) {
        case "fire":
            return new Fire(unit, randomInt(5, 15));
        case "frost":
            return new Frost(unit, randomInt(10, 50));
        case "poison":
            return new Poison(unit, randomInt(3, 8));
        case "none":
            return unit;
        default:
            throw new Error(`Неизвестный подвид: ${subType}`);
    }
}

function generateRandomUnit(): Unit {
    const unitType = randomPick<UnitType>(["warrior", "archer", "wizard"]);
    const subType = randomPick<SubType>(["fire", "frost", "poison", "none"]);

    let unit = createBaseUnit(unitType);
    unit = applySubType(unit, subType);

    return unit;
}

function generateRandomCombinedUnit(): Unit {
    const unitType = randomPick<UnitType>(["warrior", "archer", "wizard"]);
    const subTypes: SubType[] = ["fire", "frost", "poison"];

    for (let i = subTypes.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [subTypes[i], subTypes[j]] = [subTypes[j], subTypes[i]];
    }
    const count = randomPick([1, 2]);
    const selectedSubTypes = subTypes.slice(0, count);

    let unit = createBaseUnit(unitType);
    for (const subType of selectedSubTypes) {
        unit = applySubType(unit, subType);
    }

    return unit;
}

console.log("Юниты с одним подвидом\n");

for (let i = 0; i < 5; i++) {
    const unit = generateRandomUnit();
    console.log(`${i + 1}. ${unit.getDescription()}`);
    console.log(`   Общий урон: ${unit.getTotalDamage()}\n`);
}

console.log("Юниты с несколькими подвидами\n");

for (let i = 0; i < 3; i++) {
    const unit = generateRandomCombinedUnit();
    console.log(`${i + 1}. ${unit.getDescription()}`);
    console.log(`Общий урон: ${unit.getTotalDamage()}\n`);
}

console.log("Примеры из задания\n");

const fireWarrior = new Fire(new Warrior(), 10);
console.log(`1. ${fireWarrior.getDescription()}`);
console.log(`Общий урон: ${fireWarrior.getTotalDamage()}\n`);

const frostWizard = new Frost(new Wizard(), 25);
console.log(`2. ${frostWizard.getDescription()}`);
console.log(`Общий урон: ${frostWizard.getTotalDamage()}\n`);

const poisonArcher = new Poison(new Archer(), 6);
console.log(`3. ${poisonArcher.getDescription()}`);
console.log(`Общий урон: ${poisonArcher.getTotalDamage()}\n`);
