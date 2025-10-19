import { useMemo, useState } from "react";
import type { cartType, productoType } from "../types";

export default function useCart() {
    const [cart, setCart] = useState<cartType[]>([]);

    const agregarProductos = (item: productoType) => {

        const existe = cart.find(p => p.id === item.id);

        if (existe) {
            const newArray = cart.map(p => p.id === item.id ? { ...p, cantidad: p.cantidad + 1 } : p);
            setCart(newArray);
        } else {
            const newProducto = {
                ...item,
                cantidad: 1
            }

            setCart([...cart, newProducto])
        }

    }

    const aumentarCantidad = (item: cartType) => {
        setCart(cart.map(p => p.id === item.id ? {...p, cantidad: p.cantidad+1} : p))
    }

    const disminuirCantidad = (item: cartType) => {
        setCart(cart.map(p => p.id === item.id ? {...p, cantidad: p.cantidad-1} : p))
    }

    const eliminarProducto = (item: cartType) => {
        setCart(cart.filter(p => p.id !== item.id));
    }

    const calcularSubTotal = useMemo(() => {
        const resultado = cart.reduce((total, item) => (item.cantidad * item.precio) + total , 0);
        return resultado
    }, [cart])

    const calcularIVA = useMemo(() => {
        return calcularSubTotal * 0.16
    }, [cart])
    
    const calcularTotal = useMemo(() => {
        return calcularSubTotal + calcularIVA
    }, [cart])

    return {
        cart,
        agregarProductos,
        aumentarCantidad,
        disminuirCantidad,
        eliminarProducto,
        calcularSubTotal,
        calcularIVA,
        calcularTotal
    }
}
