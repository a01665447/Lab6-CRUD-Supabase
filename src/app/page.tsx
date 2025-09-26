'use client'
import { useEffect, useState } from 'react'
import { db } from '../../firebase/firebase.config'
import { addDoc, collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";

export default function EmpleadosCRUD() {
  const [nombre, setNombre] = useState("");
  const [puesto, setPuesto] = useState("");
  const [empleados, setEmpleados] = useState<any>([]);

  
  const agregarEmpleado = async () => {
    if (!nombre || !puesto) {
      alert('son obligatorios');
      return;
    }

    await addDoc(collection(db, 'empleados'), { 
      nombre: nombre,
      puesto: puesto 
    });
    
    setNombre('');
    setPuesto('');
    obtenerEmpleados();
  }

  
  const editarEmpleado = async (id: string, nombreActual: string, puestoActual: string) => {
    const nuevoNombre = prompt("Nuevo nombre ", nombreActual);
    const nuevoPuesto = prompt("Nuevo puesto ", puestoActual);
    
    if (!nuevoNombre || !nuevoPuesto) return;
    
    await updateDoc(doc(db, 'empleados', id), {
      nombre: nuevoNombre,
      puesto: nuevoPuesto
    });
    
    obtenerEmpleados();
  }

 
  const eliminarEmpleado = async (id: string) => {
    if (confirm('Eliminarás este usuario ')) {
      await deleteDoc(doc(db, 'empleados', id));
      obtenerEmpleados();
    }
  }


  const obtenerEmpleados = async () => {
    const snapshot = await getDocs(collection(db, 'empleados'));
    setEmpleados(snapshot.docs.map((doc) => ({ 
      id: doc.id, 
      nombre: doc.data().nombre,
      puesto: doc.data().puesto 
    })));
  }

  useEffect(() => {
    obtenerEmpleados();
  }, []);

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold text-center mb-8">CRUD empleados</h1>
      
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-8 max-w-md mx-auto">
        <h2 className="text-xl font-semibold mb-4">Agregar empleado</h2>
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Nombre del empleado"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="border p-2 rounded w-full"
          />
          <input 
            type="text" 
            placeholder="Puesto"
            value={puesto}
            onChange={(e) => setPuesto(e.target.value)}
            className="border p-2 rounded w-full"
          />
          <button 
            onClick={agregarEmpleado}
            className="bg-blue-500 text-white p-2 rounded w-full hover:bg-blue-600"
          >
            Agregar empleado
          </button>
        </div>
      </div>

     
      <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-4xl mx-auto">
        <table className="min-w-full"> 
          <thead className="bg-gray-100">
            <tr>  
              <th className="p-3 text-left">Nombre</th>
              <th className="p-3 text-left">Puesto</th>
              <th className="p-3 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {empleados.map((empleado: any) => (
              <tr key={empleado.id} className="border-b">
                <td className="p-3">{empleado.nombre}</td>
                <td className="p-3">{empleado.puesto}</td>
                <td className="p-3 space-x-2">
                  <button 
                    className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600"
                    onClick={() => editarEmpleado(empleado.id, empleado.nombre, empleado.puesto)}
                  >
                    Editar
                  </button>
                  <button 
                    className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
                    onClick={() => eliminarEmpleado(empleado.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}