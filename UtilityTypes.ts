interface Funcionario {
    id: number;
    nome: string;
    salario: number;
    cargo: string;
}

type AtualizacaoFuncionario = Partial<Funcionario>

type ResumoFuncionario = Pick<Funcionario, 'nome' | 'cargo'>

interface Obra {
    id: number;
    nome: string;
    endereco: string;
    orcamento: number;
    status: "planejamento" | "andamento" | "concluida";
    dataInicio: Date;
}

type ResumoObra = Pick<Obra, 'id'|'nome'|'status'>
type DadosFinaceirosObra = Pick<Obra, 'orcamento'|'dataInicio'>
// Pick permite que modificacoes interfaces de maneira mais simples e sem ter que reescrever

interface Despesa {
    id: number;
    descricao: string;
    valor: number;
    fornecedor: string;
    data: Date;
    aprovado: boolean;
}

type NovaDespesa = Omit<Despesa, 'id'|'aprovado'>
type DespesaPublica = Omit<Despesa, 'id'|'valor'|'fornecedor'>
// Omit serve nos casos em que a maioria das propriedades vai ser mantida

type CategoriaDespesa =
    | "material"
    | "mao_de_obra"
    | "equipamento";

type LimitesDespesas = Record<CategoriaDespesa, number>

type StatusObra =
    | "planejamento"
    | "andamento"
    | "concluida"
    | "suspensa";

type QuantidadeObras = Record<StatusObra, number>

const quantidadeObras: QuantidadeObras = {
    planejamento: 5,
    andamento: 12,
    concluida: 8,
    suspensa: 2
}

const categorias = [
    "engenheiro",
    "operario",
    "administrador"
] as const;

type CategoriaFuncionario = typeof categorias[number];

function validarCategoria(valor: unknown): valor is CategoriaFuncionario {
    return typeof valor === "string" &&
        categorias.includes(valor as CategoriaFuncionario);
}