import { Unit } from "./Unit";
export class Archer extends Unit {
    constructor() {
        super("Лучник", 12);
    }

    getDescription(): string {
        return `Лучник, базовый урон ${this._baseDamage}`;
    }


    getTotalDamage(): number {
        return this._baseDamage;
    }
}
