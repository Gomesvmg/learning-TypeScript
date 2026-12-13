import { Request, Response } from "express";
import { validarRegistrarGasto } from "../typeGuards/RegistrarGastoValidator";

interface RegistrarGastoDTO {
    etapaId: number;
    descricao: string;
    valor: number;
}

function isRegistrarGastoDTO(dados: unknown): dados is RegistrarGastoDTO {
    if (typeof dados !== "object" || dados === null || Array.isArray(dados)) {
        return false;
    }

    const gasto = dados as Record<string, unknown>;
    return typeof gasto.etapaId === "number"
        && typeof gasto.descricao === "string"
        && typeof gasto.valor === "number";
}

app.post("/gastos", async (req: Request, res: Response) => {
    
    const resposta = validarRegistrarGasto(req.body)
    
    if (!resposta.sucesso) {
        return res.status(400).json({
            erros: resposta.erros
        })
    }

    await gastoService.registrar(resposta.dados);

    return res.sendStatus(201);
});


