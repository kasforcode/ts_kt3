import { Unit } from "./Unit";
export class Wizard extends Unit {
    constructor() {
        super("Маг", 10);
    }

    getDescription(): string {
        return `Маг, базовый урон ${this._baseDamage}`;
    }

    getTotalDamage(): number {
        return this._baseDamage;
    }
}
