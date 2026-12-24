# Playbook: de cero al simulador funcionando

De la carpeta vacía al robot con los ojos vendados que encuentra la tabla en la pantalla. Cada fase termina con una comprobación.

## Lo que vas a tener al final

```
ache-o-skate-sem-ver/
├── kit/
│   ├── index.html      página y estilo
│   ├── sentir.js       el cálculo y el programa que busca
│   ├── simulador.js    dibujo y controles
│   └── textos.js       textos PT, EN y ES
└── tests/
    └── sentir.test.js
```

```mermaid
flowchart LR
  P[Pie enviado por debajo del suelo] --> B[Choca con el suelo o con la tabla]
  B --> J[Rodilla y cadera se detienen antes]
  J --> H[Altura del pie]
  H --> D{¿Suelo, tabla o punta?}
  D --> N[Próximo lugar para pisar]
  N --> P
```

## Fase 1: la pierna

Vista de lado; x hacia la derecha, z hacia arriba, suelo en z = 0. Medidas de ejemplo, en metros:

| Medida | Valor |
|---|---|
| Muslo y pantorrilla | 0,36 cada uno |
| Altura de la cadera | 0,68 |
| Cadera por detrás del pie | 0,12 |
| Tobillo por encima de la suela | 0,06 |

**Instrucción para la IA:** "Crea `kit/sentir.js` con estas medidas. Escribe `angulos(dx, dz)`, que recibe la posición del tobillo respecto a la cadera y devuelve los ángulos de la cadera y de la rodilla mediante la ley de los cosenos, y `posicao(ángulos)`, que hace el camino de vuelta."

**Comprueba:** posición → ángulos → posición devuelve el mismo punto.

## Fase 2: el toque

Tabla de 0,79 m, con la parte plana a 0,11 m del suelo y puntas de 0,14 m que suben 0,055 m más.

**Instrucción para la IA:** "Escribe `altura(skate, x)` y `tocar(skate, x, acaso)`. En el toque, el pie se envía a z = −0,02 y se detiene a la altura de lo que haya debajo. Devuelve la diferencia en grados entre el ángulo enviado y el medido, con hasta 0,3 grados de error al azar, y la altura calculada solo a partir de los ángulos medidos. Por debajo de 5 cm es suelo, hasta 12,5 cm es la parte plana de la tabla, por encima es punta."

**Comprueba:** en el suelo la rodilla difiere unos 7 grados; en la parte plana, unos 36.

## Fase 3: el programa que busca

**Instrucción para la IA:** "Escribe `proximo(toques)`, que recibe solo la lista de toques ya dados, nunca la tabla. Si todavía no encontró la tabla, pisa en 0, 0,6, −0,6, 1,2 y −1,2. Con la tabla encontrada, ve hacia la derecha hasta encontrar suelo y divide el intervalo por la mitad hasta que queden 3 cm. La respuesta es el punto medio."

**Comprueba:** `node --test tests/sentir.test.js`. Las pruebas que no pueden faltar:
1. con error de sensor, el suelo y la tabla nunca se confunden en 2.000 toques;
2. `proximo` tiene un solo parámetro;
3. en 1.000 tablas normales y 1.000 largas, el error se mantiene en hasta 2 cm y el programa usa como máximo 12 toques.

## Fase 4: el dibujo

**Instrucción para la IA:** "Dibuja en un canvas 2D, sin bibliotecas, un robot de lado con los ojos vendados. La pierna de adelante usa `angulos`. La sala está a oscuras y la tabla solo aparece con la luz encendida. Cada toque deja una marca: gris para el suelo, verde agua para la parte plana, amarilla para la punta. Un contorno de línea discontinua muestra hasta dónde se envió el pie."

**Comprueba:** abre `kit/index.html?semente=14&demo=busca`. El programa encuentra la punta en 7 toques y la luz se enciende.

## Fase 5: los controles y los idiomas

- Tocar en la sala pisa en ese lugar; el control deslizante y el botón "Pisar aquí" hacen lo mismo con el teclado.
- "La punta está aquí" marca, enciende la luz y muestra el error en centímetros.
- Todo el texto está en `kit/textos.js`, con las mismas claves en los tres idiomas.

**Comprueba:** ábrelo con 360 px de ancho, sin desplazamiento hacia los lados, en los tres idiomas.

## Fase 6: publicar

1. Crea el repositorio y copia `.github/workflows/pages.yml`.
2. En Settings → Pages, elige "GitHub Actions".
3. `git push`. La dirección queda como `https://<tu-cuenta>.github.io/<repositorio>/kit/?lang=es`.

## Lo que este proyecto no enseña

No enseña a entrenar un robot. La investigación que inspiró el kit entrenó una política por truco en simulación (Isaac Lab, PPO) y la llevó a un Unitree G1: [arXiv:2612.11084](https://arxiv.org/abs/2612.11084).
