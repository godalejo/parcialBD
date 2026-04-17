// Get Elements
const getAllButton = document.getElementById("getAllBtn");

getAllButton.addEventListener('click', async function () {
    try {
        const response = await fetch('/profesores');
        const data = await response.json();

        const list = document.getElementById('getAllResult');
        list.innerHTML = '';

        if (data.length === 0) {
            list.innerHTML = '<li>No hay profesores registrados</li>';
            return;
        }

        data.forEach(profesor => {
            const li = document.createElement('li');
            li.textContent = 
                `ID: ${profesor.id} | Nombre: ${profesor.nombre} ${profesor.apellidos} | Identificación: ${profesor.identificacion} | Estado: ${profesor.estado}`;
            list.appendChild(li);
        });

    } catch (error) {
        console.error('Error getting profesores:', error);
        document.getElementById('getAllResult').innerHTML = '<li>Error obteniendo datos</li>';
    }
});