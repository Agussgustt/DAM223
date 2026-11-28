function obteneLocalStorage(){
    if (typeof window === 'undefined' || !window.localStorage){
        throw new Error('localStorage no definido');
    }
    return window.localStorage;
}

export function guardarItem(clave, valor){
    const storage = obteneLocalStorage();
    storage.setItem(clave, JSON.stringify(valor));
}

export function obtenerItem(clave, valorPorDefcto = null){
    try{
        const storage = obteneLocalStorage();
        const raw = storage.getItem(clave);

        if (raw === null) return valorPorDefcto;
        return JSON.parse(raw);
    }catch (error){
        console.error('Error al leer clave', error);
        return valorPorDefcto
    }

}

export function eliminarItem(clave) {
  const storage = obteneLocalStorage();
  storage.removeItem(clave);
}

