import { UnitDecorator } from "./UnitDecorator";
import { Unit } from "./Unit";
export class Frost extends UnitDecorator {
    private _slowdown: number;

    constructor(unit: Unit, slowdown: number = 30) {
        super(unit);
        this._slowdown = slowdown;
    }

    get slowdown(): number {
        return this._slowdown;
    }

    getDescription(): string {
        return `Морозный ${this.decoratedUnit.getDescription()} с эффектом замедления ${this._slowdown}%`;
    }

    getTotalDamage(): number {
        return this.decoratedUnit.getTotalDamage();
    }
}
