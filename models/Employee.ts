export default class Employee {

    private id: number
    public nome: string;
    protected salario: number;

    constructor(id: number, nome: string, salario: number) {
        this.id = id
        this.nome = nome;
        this.salario = salario;
    }

    calcularSalario(): number {
        return this.salario * 12
    }
}