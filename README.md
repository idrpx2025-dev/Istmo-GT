# Istmo GT · Horizonte abierto

[**Jugar en el navegador**](https://istmo-gt-pacifico-7204.rea-de-traba-0332.chatgpt.site/) · [**Descargar ZIP**](https://github.com/idrpx2025-dev/Istmo-GT/releases/latest/download/Istmo-GT-Mundial.zip) · [Ver tráiler](https://istmo-gt-pacifico-7204.rea-de-traba-0332.chatgpt.site/Istmo-GT-Trailer.mp4) · [Guía y controles](Guia.txt)

![Istmo GT en Sierra Alta, imagen generada con el motor del juego](Sierra.jpg)

Explora una isla con cinco paisajes, prepara uno de doce autos y completa tres historias de cinco misiones. En Mundo libre puedes estacionar, bajarte y recorrer el lugar a pie. El juego admite varios dedos, teclado, control de crucero, cambios manuales y automáticos.

## Mundial

Abre la misma sala que tus amigos. Toca el nombre del servidor para entrar. Cada sala admite hasta diez pilotos. Los autos de los demás jugadores se ven como rivales sin colisión.

| Sala | Controles en orden |
| --- | --- |
| [Pacífico](https://istmo-gt-pacifico-7204.rea-de-traba-0332.chatgpt.site/?sala=1) | Estación 8 → Mirador → Bahía este |
| [Sierra](https://istmo-gt-pacifico-7204.rea-de-traba-0332.chatgpt.site/?sala=2) | Plaza del drift → Faro norte → Mirador |
| [Cañón](https://istmo-gt-pacifico-7204.rea-de-traba-0332.chatgpt.site/?sala=3) | Radio Sur → Pista del puerto → Muelle sur |

Cada tres minutos se abre otra ronda. Gana quien cruce primero los tres controles al volante. El reloj corre durante la pausa. Toca la etiqueta de tu sala para ver la clasificación, invitar o salir. Usamos dorsales temporales, sin chat ni registro de jugador.

## Jugar sin instalar

Descarga y extrae el ZIP. Abre **Istmo-GT.html** en un navegador de escritorio. Para iPad y teléfono recomendamos el enlace web. El modo individual incluye todos los recursos en el HTML. Para Mundial y el tráiler hace falta internet. Las partidas individuales se guardan en el navegador.

| Acción | Teclado |
| --- | --- |
| Conducir o caminar | W A S D o flechas |
| Nitro o correr | Mayús |
| Freno de mano | Espacio |
| Entrar o salir del auto | F con el auto detenido |
| Cámara, crucero y mapa | C, K y N |
| Clasificación en línea y pausa | B y Esc |

## Desarrollo y distribución

El juego portátil **Istmo-GT.html** incluye el código, los gráficos, el sonido sintético y las fuentes. La [descarga completa](https://github.com/idrpx2025-dev/Istmo-GT/releases/latest) incluye también los módulos del cliente, el código de las salas, las licencias, las pruebas y las instrucciones para reconstruir el juego sin descargar recursos.

El servidor usa JavaScript y una base D1 por sala. Los archivos `servidor.mjs` y `0000_grid.sql` contienen el controlador y la tabla de plazas. Para comprobar inscripciones, tiempos de espera y clasificación con Node.js 24, ejecuta `node prueba-servidor.mjs`. La prueba trabaja en memoria y no se conecta a las salas públicas.

## Tráilers

[Tráiler horizontal](https://istmo-gt-pacifico-7204.rea-de-traba-0332.chatgpt.site/Istmo-GT-Trailer.mp4) · [Video vertical](https://istmo-gt-pacifico-7204.rea-de-traba-0332.chatgpt.site/Istmo-GT-Vertical.mp4) · [Textos para compartir](Publicaciones.txt)

## Alcance de la edición

La clasificación es recreativa. El servidor valida controles, orden y plazas, y se apoya en las posiciones que comunica cada cliente. La latencia y el rendimiento dependen de la red y el equipo. Para los autos remotos se usan representaciones simplificadas. Hay resolución de renderizado 4K opcional y shaders WebGL 2 en dispositivos compatibles. No hay DLSS ni sistema de compras.

## Créditos

**CO · ChatGPT** — asistencia en programación, diseño y pruebas. Las licencias de Lucide, Inter, Barlow Condensed y Space Grotesk se incluyen en el HTML y en el paquete completo.

