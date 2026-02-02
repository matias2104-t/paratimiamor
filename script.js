
const btn = document.getElementById('btn-llenar');
const relleno = document.getElementById('relleno-cont');
const carta = document.getElementById('mi-carta');
const instruccion = document.querySelector('.instruccion');

let clicsDados = 0;
const clicsNecesarios = 5; // <--- Puedes cambiar cuántos clics quieres aquí

btn.addEventListener('click', () => {
    clicsDados++;
    
    // Calculamos el porcentaje de llenado (ej: 1 de 5 = 20%)
    let porcentaje = (clicsDados / clicsNecesarios) * 100;
    relleno.style.height = porcentaje + '%';

    // Pequeño efecto de pulsación al hacer clic
    btn.style.transform = 'scale(0.9)';
    setTimeout(() => btn.style.transform = 'scale(1.1)', 100);

    // Si ya llegó al total de clics
    if (clicsDados >= clicsNecesarios) {
        setTimeout(() => {
            btn.style.opacity = '0';
            instruccion.style.opacity = '0';
            
            setTimeout(() => {
                btn.style.display = 'none';
                instruccion.style.display = 'none';
                carta.style.display = 'block';
            }, 500);
        }, 600);
    }
});

// 1. Funcionalidad de Llenado
btn.addEventListener('click', () => {
    relleno.style.height = '100%';
    
    // Esperar a que el corazón se llene para mostrar la carta
    setTimeout(() => {
        btn.style.opacity = '0';
        setTimeout(() => {
            btn.style.display = 'none';
            carta.style.display = 'block';
            // Efecto de zoom al aparecer
            carta.style.animation = 'aparecer 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
        }, 500);
    }, 2600);
});

// 2. Generador de Lluvia de Corazones
function crearLluvia() {
    const corazon = document.createElement('div');
    corazon.classList.add('corazon-flotante');
    
    const iconos = ['❤️', '💖', '💗', '💕', '🌸', '✨'];
    corazon.innerText = iconos[Math.floor(Math.random() * iconos.length)];
    
    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = Math.random() * 20 + 10 + "px";
    corazon.style.animationDuration = Math.random() * 2 + 3 + "s";
    corazon.style.opacity = Math.random() * 0.7 + 0.3;
    
    document.body.appendChild(corazon);
    
    setTimeout(() => {
        corazon.remove();
    }, 5000);
}

// Crea un corazón cada 100ms para una cascada espesa
setInterval(crearLluvia, 100);