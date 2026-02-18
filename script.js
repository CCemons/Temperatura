const tempDiv = document.getElementById("temp");
const estadoDiv = document.getElementById("estado");
const canvas = document.getElementById("grafica");
const ctx = canvas.getContext("2d");

let datos = [];

function actualizar() {
    let t = (20 + Math.random() * 15).toFixed(1);
    if(tempDiv) tempDiv.textContent = t + " °C";
    
    if(estadoDiv) {
        if(t > 30) {
            estadoDiv.textContent = "ALERTA: CALOR ALTO";
            estadoDiv.style.color = "#ef4444";
        } else {
            estadoDiv.textContent = "ESTADO: ÓPTIMO";
            estadoDiv.style.color = "#10b981";
        }
    }

    datos.push(t);
    if (datos.length > 20) datos.shift();
    dibujar();
}

function dibujar() {
    if(!canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#3b82f6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    datos.forEach((v, i) => {
        let x = (i / 20) * canvas.width;
        let y = canvas.height - (v * 4);
        if(i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
}

if(canvas) setInterval(actualizar, 2000);