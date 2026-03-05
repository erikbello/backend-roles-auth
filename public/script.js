document.getElementById('formRegistro').addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const datos = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
        rol_id: parseInt(document.getElementById('rol_id').value)
    };

    try {
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });

        const data = await res.json();

        if (res.ok) {
            document.getElementById('mensaje').innerText = "✅ ¡Usuario creado con éxito!";
            document.getElementById('formRegistro').reset();
        } else {
            document.getElementById('mensaje').innerText = "❌ Error: " + data.error;
        }
    } catch (err) {
        document.getElementById('mensaje').innerText = "No hay conexión con el servidor.";
    }
});
