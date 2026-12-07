import { type Expense, calculateTotal } from "./models/Expense";

class Project {
    public nome: string;
    private despesas: number;
    orcamento: number;

    constructor(nome: string, orcamento: number) {
        this.nome = nome;
        this.orcamento = orcamento;
        this.despesas = 0;
    }

    adicionarDespesa(valor: number): void {
        if (valor <= 0) {
            throw new Error('A despesa deve ser positiva');
        }

        this.despesas += valor;
    }

    consultarDespesas(): number {
        return this.despesas;
    }

    calcularSaldo(): number {
        return this.orcamento - this.despesas
    }
}

import Employee from "./models/Employee";

class Engenheiro extends Employee {
    crea: string;

    constructor(id: number, nome: string, salario: number, crea: string) {
        super(id, nome, salario);
        this.crea = crea;
    }

    calcularBonus(bonus: number): number {
        return this.salario * 0.10
    }

}

interface Funcionarios {
    nome: string;
    salario: number;

    calcularSalarioAnual(): number;
}

class Adiminstrador implements Funcionarios {
    id: number;
    cargo: string;
    nome: string;
    salario: number

    constructor(
        nome: string,
        salario: number,
        id: number,
        cargo: string
    ) {
        this.nome = nome;
        this.salario = salario;
        this.id = id;
        this.cargo = cargo;
    }

    calcularSalarioAnual(): number {
        return this.salario
    }
}

interface Repositorio<T> {
    salvar(dado: T): Promise<void>;
    buscar(id: number): Promise<T | undefined>;
}

interface Obra {
    id: number;
    nome: string;
}

class ObraRepositorio implements Repositorio<Obra> {

    async salvar(dado: Obra): Promise<void> {
        return
    }

    async buscar(id: number): Promise<Obra | undefined> {
        return undefined
    }
}

// Forma mais simples de escrever o CONSTRUCTOR
class NewEmployee {
    constructor(
        private readonly id: number,
        public nome: string,
        private cpf: number,
        protected salario: number
    ) {}
}

interface Identificavel {
    id: number
}

class Funcionario implements Identificavel {
    constructor(
        public id: number,
        public nome: string,
        private cpf: string,
        protected salary: number,
    ) {}

    calcularSalarioAnual(): number {
        return this.salary * 12
    }
}

class Engineer extends Funcionario {
    constructor(
        id: number,
        nome: string,
        cpf: string,
        salary: number,
        public crea: string
    ) {
        super(id, nome, cpf, salary);
        this.crea = crea;
    }

    calcularBonus(): number {
        return this.salary * 0.15
    }
}
interface Despesa {
    id: number;
    descricao: string;
    valor: number;
}
//variavel ficticia dos dados
const despesas: Despesa[] = []

function calcularDesconto(valor: number, percentual: number) {
    return valor - (valor * percentual / 100);
}

function buscarDespesa(id: number): Despesa | undefined {
    const result = despesas.find(despesa => despesa.id === id)
    return result;
}

function exibirDespesa(id: number): void {
    const despesa = buscarDespesa(id);
    if (despesa) {
        console.log(despesa.descricao);
    }
}