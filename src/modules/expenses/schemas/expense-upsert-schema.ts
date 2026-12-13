import { toNumber } from "@/app/utils/zod-helpers";
import * as z from "zod";

export const expenseUpsertSchema = z.object({
  name: z.string().nonempty("Richiesto"),
  amount: toNumber(
    z
      .number({
        error: (issue) =>
          issue.input === undefined ? "Importo richiesto" : undefined,
      })
      .positive("Importo positivo")
  ),
  paidAt: z.date(),
  categoryId: toNumber(z.number()),
  payerUserId: toNumber(z.number()),
  chargedUserIds: z.array(toNumber(z.number())),
});

export type ExpenseUpsert = z.infer<typeof expenseUpsertSchema>;
