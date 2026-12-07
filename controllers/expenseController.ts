import {app, req, res} from ''

interface RegistrarGastoDTO {
    etapaId: number;
    descricao: string;
    valor: number;
}

app.post("/gastos", async (req: unknown, res: unknown) => {
    const { etapaId, descricao, valor } = req.body as RegistrarGastoDTO;

    if (typeof etapaId !== 'number') {
        throw new Error('Id invalido')
    }

    if (typeof descricao !== 'string') {
        throw new Error('Descricao invalida')
    }

    if (typeof valor !== 'number' || valor <= 0) {
        throw new Error('Valor invalido')
    }
    
    await gastoService.registrar(req.body);

    res.status(201).send();
});


