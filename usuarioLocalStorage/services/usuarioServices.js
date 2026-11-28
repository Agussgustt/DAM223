import { obtenerItem, guardarItem } from "../storage/localStorage";

const CLAVE_USUARIOS = 'practica21';

function validarUsuario({ nombre, edad }){
    if (!nombre || !nombre.trim()){
        throw new Error('El nombre es obligatorio');
    }

    const edadNumero = Number(edad);
    if (edad === '' || edad === undefined || edad === null || Number.isNaN(edadNumero || edadNumero <= 0)){
        throw new Error('Ingresa una edad valida');
    }
}

export function obtenerUsuario(){
    return obtenerItem(CLAVE_USUARIOS, []);
}

export function crearUsuario({nombre, edad}){
    validarUsuario({ nombre, edad});

    const usuarios = obtenerUsuario();
  const nuevoUsuario = {
    id: String(Date.now()),
    nombre: nombre.trim(),
    edad: Number(edad),
  };

  guardarItem(CLAVE_USUARIOS, [...usuarios, nuevoUsuario]);
  return nuevoUsuario;
}

export function actualizarUsuario(id, { nombre, edad }) {
  validarUsuario({ nombre, edad });

  const usuarios = obtenerUsuario();
  const indice = usuarios.findIndex((u) => String(u.id) === String(id));

  if (indice === -1) {
    throw new Error('Usuario no encontrado.');
  }

  const actualizados = [...usuarios];
  actualizados[indice] = {
    ...actualizados[indice],
    nombre: nombre.trim(),
    edad: Number(edad),
  };

  guardarItem(CLAVE_USUARIOS, actualizados);
  return actualizados[indice];
}

export function eliminarUsuario(id) {
  const usuarios = obtenerUsuario();
  const filtrados = usuarios.filter((u) => String(u.id) !== String(id));
  guardarItem(CLAVE_USUARIOS, filtrados);
}