const despesa = {
    id: 1,
    descricao: "Cimento",
    valor: 1200
} as const;

type TipoDespesa = typeof despesa;

const categoriasDespesa = {
    MATERIAL: "material",
    MAO_DE_OBRA: "mao_de_obra",
    EQUIPAMENTO: "equipamento"
} as const;

type mat = TipoDespesa[keyof TipoDespesa]

type ChaveCategoria = keyof typeof categoriasDespesa

type ValorCategoria = typeof categoriasDespesa[keyof typeof categoriasDespesa]

const a = categoriasDespesa.MAO_DE_OBRA