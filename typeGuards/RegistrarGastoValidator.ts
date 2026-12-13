interface RegistrarGastoInput {
    obraId: number;
    etapaId: number;
    descricao: string;
    valor: number;
}

export interface ErroValidacao {
  campo: keyof RegistrarGastoInput | 'body' ;
  mensagem: string;
}

export type ResultadoValidacao<T> =
  | { sucesso: true; dados: T }
  | { sucesso: false; erros: ErroValidacao[] };
  
function isObjeto(entrada: unknown): entrada is Record<string, unknown> {
    return (typeof entrada !== 'object' || entrada === null || Array.isArray(entrada))
}

function lerIdPositivo(valor: unknown): number | null {

    if (typeof valor !== 'string') return null;
  
    const numero = Number(valor.trim())
    return Number.isSafeInteger(numero) && numero > 0 ? numero : null;
}

function lerValorPositivo(valor: unknown): number | null {
    let numero: number;

    if (typeof valor === 'number') {
        numero = valor;
    } else if (typeof valor === 'string') {
        numero = Number(valor.trim())
    } else { return null }

    return Number.isFinite(numero) && numero > 0 ? numero : null;
}

export function validarRegistrarGasto(
    entrada: unknown,
): ResultadoValidacao<RegistrarGastoInput> {
    if(!isObjeto(entrada)) {
        return {
            sucesso: false,
            erros: [{ 
                campo: "body", 
                mensagem: "O corpo da requisição deve ser um objeto JSON" 
            }]
        }
    }

    const erros: Array<ErroValidacao> = []

    const obraId = lerIdPositivo(entrada.obraId)
    if (obraId === null) {
        erros.push({
            campo: 'obraId',
            mensagem: 'obraId deve ser um numero inteiro positivo'
        })
    }

    const etapaId = lerIdPositivo(entrada.etapaId)
    if (etapaId === null) {
        erros.push({
            campo: 'etapaId',
            mensagem: 'etapaId deve ser um numero inteiro positivo'
        })
    }

    const descricao = 
        typeof entrada.descricao === 'string'? 
        entrada.descricao.trim() : 
        "";
    
    if (descricao === "") {
        erros.push({
            campo: 'descricao',
            mensagem: 'descricao deve ser um texto não vazio"
        })
    }

    const valor = lerValorPositivo(entrada.valor)
    if (valor === null) {
        erros.push({
            campo: "valor",
            mensagem: "valor deve ser um número finito e positivo"
        })
    }

    if (erros.length > 0 || obraId === null || etapaId === null || valor === null) {
        return { sucesso: false, erros}
    }

    return { sucesso: true, dados: { obraId, etapaId, descricao, valor }}
}
