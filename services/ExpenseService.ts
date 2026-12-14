interface Gasto {
    id: number;
    obraId: number;
    etapaId: number;
    descricao: string;
    valor: number;
    criadoEm: Date;
    criadoPor: number;
}

interface GastoDB {
    id: number;
    obraId: number;
    etapaId: number;
    descricao: string;
    valorCentavos: number;
    criadoEm: Date;
    criadoPor: number;
}

function converterGastoParaDB(entrada: Gasto): GastoDB {
    
    const { valor, ...restante } = entrada

    return {
        ...restante,
        valorCentavos: Math.round(valor * 100)
    }
}