import { UnitDecorator } from "./UnitDecorator";
import { Unit } from "./Unit";
export class Fire extends UnitDecorator {
    private _fireDamage: number;

    constructor(unit: Unit, fireDamage: number = 10) {
        super(unit);
        this._fireDamage = fireDamage;
    }

    get fireDamage(): number {
        return this._fireDamage;
    }

    getDescription(): string {
        return `Огненный ${this.decoratedUnit.getDescription()} с дополнительным уроном от огня ${this._fireDamage}`;
    }

    getTotalDamage(): number {
        return this.decoratedUnit.getTotalDamage() + this._fireDamage;
    }
}
