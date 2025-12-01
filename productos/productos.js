import data from '../datos.js';

// Abrir/Cerrar modal
function abrirModal() {
    document.getElementById('modal').classList.add('activo');
    document.getElementById('titulo').textContent = 'Nuevo Producto';
    document.getElementById('form').reset();
    document.getElementById('id').value = '';
}

function cerrarModal() {
    document.getElementById('modal').classList.remove('activo');
}

// Renderizar tabla
function renderizar() {
    const tbody = document.getElementById('tabla');
    tbody.innerHTML = '';

    if (data.productos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="vacio">No hay productos</td></tr>';
        return;
    }

    data.productos.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>$${p.precio.toLocaleString()}</td>
                <td>${p.categoria}</td>
                <td>
                    <span class="btn-editar" onclick="editar(${p.id})">Editar</span>
                    <span class="btn-eliminar" onclick="eliminar(${p.id})">Eliminar</span>
                </td>
            </tr>
        `;
    });
}

// Guardar (crear o editar)
document.getElementById('form').onsubmit = (e) => {
    e.preventDefault();
    
    const id = document.getElementById('id').value;
    const nombre = document.getElementById('nombre').value;
    const precio = parseFloat(document.getElementById('precio').value);
    const categoria = document.getElementById('categoria').value;

    if (id) {
        const p = data.productos.find(p => p.id == id);
        p.nombre = nombre;
        p.precio = precio;
        p.categoria = categoria;
    } else {
        data.productos.push({ id: data.idContador++, nombre, precio, categoria });
    }

    cerrarModal();
    renderizar();
};

// Editar
function editar(id) {
    const p = data.productos.find(p => p.id === id);
    document.getElementById('id').value = p.id;
    document.getElementById('nombre').value = p.nombre;
    document.getElementById('precio').value = p.precio;
    document.getElementById('categoria').value = p.categoria;
    document.getElementById('titulo').textContent = 'Editar Producto';
    document.getElementById('modal').classList.add('activo');
}

// Eliminar
function eliminar(id) {
    if (confirm('¿Eliminar este producto?')) {
        data.productos = data.productos.filter(p => p.id !== id);
        renderizar();
    }
}

// Inicializar
renderizar();

// Exponer funciones al scope global para los onclick inline
window.abrirModal = abrirModal;
window.cerrarModal = cerrarModal;
window.editar = editar;
window.eliminar = eliminar;