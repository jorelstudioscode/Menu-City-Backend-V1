import { Schema } from "effect";

export const LoginSchema = Schema.Struct({
    email: Schema.String
        .annotate({
            message: 'El email tiene que ser un texto'
        })
        .check(Schema.isPattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { message: 'Tiene que ser un email valido' }))
        .annotateKey({ messageMissingKey: 'El email es obligatorio' }),
    password: Schema.String
        .annotate({
            message: 'La contraseña tiene que ser un texto'
        })
        .check(Schema.isMinLength(4, { message: 'La contraseña tiene que tener al menos 4 caracteres' }))
        .annotateKey({ messageMissingKey: 'La contraseña es obligatoria' })
}).annotate({ message: 'El login es requerido' })