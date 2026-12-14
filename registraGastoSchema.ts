import {type Request, Response } from 'express'
import { z } from "zod";

const registrarGastoSchema = z.object({
    obraId: z.coerce.number().int().positive(),
    etapaId: z.coerce.number().int().positive(),
    descricao: z.string().trim().min(1),
    valor: z.coerce.number().finite().positive()
})

type RegistrarGastoInput = z.infer<typeof registrarGastoSchema>

app.post("/gastos", async (req: Request, res: Response) => {
    const resultado = registrarGastoSchema.safeParse({
        ...req.body,
        obraId: req.params.obraId
    });

    if (!resultado.success) {
        return res.status(400).json({
            erros: resultado.error.issues
        });
    }

    await gastoService.registrar(resultado.data);

    return res.sendStatus(201);
});