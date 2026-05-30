import { Unit } from "./Unit";

export abstract class UnitDecorator extends Unit {
    protected decoratedUnit: Unit;

    constructor(unit: Unit) {
        super(unit.name, unit.baseDamage);
        this.decoratedUnit = unit;
    }

    get name(): string {
        return this.decoratedUnit.name;
    }

    get baseDamage(): number {
        return this.decoratedUnit.baseDamage;
    }

    abstract getDescription(): string;
    abstract getTotalDamage(): number;
}
