export abstract class Unit {
    protected _name: string;
    protected _baseDamage: number;

    constructor(name: string, baseDamage: number) {
        this._name = name;
        this._baseDamage = baseDamage;
    }

    get name(): string {
        return this._name;
    }

    get baseDamage(): number {
        return this._baseDamage;
    }
    abstract getDescription(): string;
    abstract getTotalDamage(): number;
}
