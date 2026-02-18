document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('graficaHistorica').getContext('2d');
    const tabla = document.getElementById('tablaDatos');
    
    // Generar datos simulados
    let registros = [];
    let sumaTotal = 0;

    for (let i = 0; i < 10; i++) {
        let valor = (18 + Math.random() * 12).toFixed(1);
        registros.push(parseFloat(valor));
        sumaTotal += parseFloat(valor);

        // Llenar tabla
        let fila = `<tr>
            <td>18/02/2026 12:${i}0</td>
            <td>${valor} °C</td>
            <td style="color: ${valor > 28 ? '#ef4444' : '#10b981'}">${valor > 28 ? 'ALTO' : 'NORMAL'}</td>
        </tr>`;
        tabla.innerHTML += fila;
    }

    // Calcular estadísticas
    document.getElementById('tempMax').textContent = Math.max(...registros).toFixed(1) + " °C";
    document.getElementById('tempMin').textContent = Math.min(...registros).toFixed(1) + " °C";
    document.getElementById('tempProm').textContent = (sumaTotal / registros.length).toFixed(1) + " °C";

    // Dibujar Gráfica Histórica
    function dibujarHistorica() {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 4;
        ctx.beginPath();
        
        registros.forEach((v, i) => {
            let x = (i / (registros.length - 1)) * ctx.canvas.width;
            let y = ctx.canvas.height - (v * 5); // Escala
            if(i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
            
            // Puntos
            ctx.fillStyle = "#fff";
            ctx.fillRect(x-3, y-3, 6, 6);
        });
        ctx.stroke();
    }

    dibujarHistorica();
});