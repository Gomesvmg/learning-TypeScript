const ExpenseTypes = {
    material: "MATERIAL",
    mao_de_obra: "MAO_DE_OBRA",
    equipamento: "EQUIPAMENTO"
} as const;

type IExpenseTypes = typeof ExpenseTypes[keyof typeof ExpenseTypes];

