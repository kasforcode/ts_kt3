import { UnitDecorator } from "./UnitDecorator";
import { Unit } from "./Unit";
export class Poison extends UnitDecorator {
    private _poisonDamage: number;

    constructor(unit: Unit, poisonDamage: number = 5) {
        super(unit);
        this._poisonDamage = poisonDamage;
    }

    get poisonDamage(): number {
        return this._poisonDamage;
    }

    getDescription(): string {
        return `Ядовитый ${this.decoratedUnit.getDescription()} с периодическим уроном от яда ${this._poisonDamage}`;
    }

    getTotalDamage(): number {

        return this.decoratedUnit.getTotalDamage() + this._poisonDamage;
    }
}
