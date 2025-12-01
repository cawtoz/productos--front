import data from '../datos.js';

// Calcular estadísticas
function calcular() {
    const total = data.productos.length;
    const valor = data.productos.reduce((sum, p) => sum + p.precio, 0);
    const promedio = valor / total;

    document.getElementById('total').textContent = total;
    document.getElementById('valor').textContent = '$' + valor.toLocaleString('es-CO');
    document.getElementById('promedio').textContent = '$' + Math.round(promedio).toLocaleString('es-CO');
}

// Mostrar productos
function mostrar() {
    const tbody = document.getElementById('tabla');
    tbody.innerHTML = '';

    data.productos.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>$${p.precio.toLocaleString('es-CO')}</td>
                <td>${p.categoria}</td>
                <td><a href="/productos/" class="btn-link">Ver</a></td>
            </tr>
        `;
    });
}

// Inicializar
calcular();
mostrar();