import { Request, Response, NextFunction } from "express";
import { ZodTypeAny, ZodError } from "zod";

// Alteramos de ZodSchema para ZodTypeAny (Adeus palavra riscada!)
export function validate(schema: ZodTypeAny) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // parse() valida E transforma os dados (trim, toLowerCase, etc.)
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        // Mudamos de .errors para .issues (Adeus sublinhado vermelho!)
        const erros = error.issues.map((issue) => ({
          campo: issue.path.join("."),
          mensagem: issue.message,
        }));

        // 422 Unprocessable Entity
        res.status(422).json({ erro: "Dados inválidos", detalhes: erros });
        return;
      }
      next(error);
    }
  };
}