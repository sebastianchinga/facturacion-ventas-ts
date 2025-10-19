export type productoType = {
    id: number,
    nombre: string,
    precio: number,
    descripcion: string,
    stock: number
}

export type clienteType = {
    nombre: string,
    email: string,
    telefono: string,
    dni: number | null
}

export type cartType = productoType & {
    cantidad: number
}

export type alertaType = {
    msg: string,
    error: boolean
}