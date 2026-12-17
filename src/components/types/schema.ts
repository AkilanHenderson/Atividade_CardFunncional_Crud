import {z} from 'zod';

 export const taskSchema = z.object({
    title: z.string()
    .min(3, { message: "Titulo é preciso" })
    .max(100, { message: "Titulo é muito grande" })
    .trim()
});

export type TaskFormData = z.infer<typeof taskSchema>;

