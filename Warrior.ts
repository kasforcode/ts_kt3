import { Unit } from "./Unit";
export class Warrior extends Unit {
    constructor() {
        super("Воин", 15);
    }

    getDescription(): string {
        return `Воин, базовый урон ${this._baseDamage}`;
    }

    getTotalDamage(): number {
        return this._baseDamage;
    }
}
