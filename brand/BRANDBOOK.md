# Nesys

**Software que sostiene.** Manual de marca de Nesys, la empresa de software de Nehuen Goñi. Dirección elegida: **Estructura** (noviembre 2026).

> Estado: exploración aprobada. No se imprime papelería ni se paga un logo final hasta tener la respuesta del agente de marcas sobre “Nesys” (clases 41 y 42). Si el nombre cambia, se conserva todo el sistema y solo se reemplaza el nombre.

## La idea

Nesys construye software que sostiene negocios: tres ecommerce en producción, sitios para una empresa de marketing de EE. UU. y TrickApp, la plataforma de torneos de truco que usa una liga nacional. La marca tiene que transmitir eso: algo sólido, claro y que ya funciona.

La dirección visual toma la claridad técnica de Stripe, sobre un violeta noche casi negro en lugar del azul corporativo de siempre. El símbolo es una “n” hecha de **dos pilares y una viga**: la firma de la empresa dibujada.

Tres reglas resumen todo el sistema:

1. **Violeta noche para lo que pesa**: el símbolo, los bloques, el botón principal.
2. **Cian para lo que se mueve**: links, foco, el detalle que guía la mirada. Poco.
3. **Bordes, no sombras.** La estructura se muestra con líneas finas (`linea`) y fondos (`superficie`, `hielo`), no con efectos.

## Logo

### Piezas

| Pieza | Uso |
| --- | --- |
| **Logo horizontal**: símbolo + “nesys” | La versión principal. Web, firma de mail, documentos, tarjeta. |
| **Símbolo solo** | Ícono de app, avatar de redes, favicon, sellos, merch. |
| **“nesys” solo** | Solo en el pie de productos (“Un producto de nesys”), donde el símbolo va al lado en chico. |

El nombre se escribe **nesys**, en minúscula, en IBM Plex Sans Semibold con tracking −0,035 em. En texto corrido se escribe Nesys, con mayúscula inicial.

### Construcción del símbolo

Cuadrado de 64 × 64 unidades, esquinas rectas (`radius-0`).

- **Viga**: 36 × 9 unidades, a 14 del borde izquierdo y 16 del superior.
- **Pilares**: 10 × 34 unidades cada uno, apoyados bajo la viga a 14 de cada borde lateral.
- El hueco entre los pilares (16 unidades) es más ancho que cada pilar: así la “n” se lee aun a 16 px.

En el logo horizontal, el símbolo mide lo mismo que la altura de la “n” de “nesys” más un 10 %, y la separación entre los dos es igual a 0,3 veces el lado del símbolo.

### Logo horizontal con símbolo grande

Variante para el menú y el pie de la web, donde el logo va chico y el símbolo tiene que leerse.

- **Lado del símbolo**: el del logo horizontal más el descendente de la “y” (≈ 1,34 veces). Es la distancia entre el borde superior del símbolo normal y el pie de la “y”.
- **Apoyo**: la base del cuadrado va sobre la línea de base de la “n”, igual que en el logo horizontal. El cuadrado crece hacia arriba, nunca hacia abajo.
- **Nombre**: mismo tamaño y misma separación que en el logo horizontal (0,3 veces el lado del símbolo *normal*).
- **Área de seguridad y mínimo**: los del logo horizontal, medidos sobre el nombre.
- Fuera de la web (firma de mail, documentos, tarjeta) se usa el logo horizontal.

En el código es `<Logo symbol="grande" />` (`src/components/brand/Logo.tsx`).

### Versiones de color

| Fondo | Símbolo | Nombre |
| --- | --- | --- |
| `fondo`, `superficie`, `hielo` | cuadrado `violeta-noche`, n `sobre-marca` | `tinta` |
| `violeta-noche` | cuadrado `sobre-marca`, n `violeta-noche` | `sobre-marca` |
| `fondo` del tema oscuro (#120D22) | cuadrado `tinta`, n `fondo` | `tinta` |
| `cian` (solo íconos) | cuadrado `cian`, n `sobre-marca` | — |
| Fotos o colores de otra marca (ej. verde de TrickApp) | cuadrado blanco, n en el color del fondo | blanco |

### Área de seguridad y tamaño mínimo

- Alrededor del logo queda libre, como mínimo, el ancho de un pilar × 2 (20 de las 64 unidades del símbolo).
- Símbolo: mínimo 16 px en pantalla, 6 mm impreso.
- Logo horizontal: mínimo 96 px de ancho en pantalla, 25 mm impreso.

### No hacer

- No redondear las esquinas del símbolo (el ícono de app lo recorta el sistema operativo; el archivo va recto).
- No poner la “n” sin su cuadrado.
- No usar el cian como color del cuadrado en el logo horizontal: el cian queda para íconos.
- No agregar sombras, degradados ni contornos.
- No usar la N de nodos de las exploraciones anteriores: quedó descartada.

## Color

La paleta de marca son cinco colores. El resto de los tokens (`superficie`, `texto-secundario`, `linea` y estados) son de interfaz.

| Color | Token | Valor | Para qué |
| --- | --- | --- | --- |
| Violeta noche | `violeta-noche` | #1E1538 | Marca, bloques, botón principal, títulos |
| Blanco | `fondo` | #FFFFFF | Fondo principal |
| Cian | `cian` | #0A7C8F | Acento, links, foco |
| Hielo | `hielo` | #EAF2F5 | Secciones destacadas |
| Acero | `acero` | #52606D | Texto secundario, etiquetas |

**Proporción de uso** en una pieza típica: 50 blanco · 15 hielo · 25 violeta noche · 4 acero · 6 cian. Si el cian pasa del 10 %, la pieza grita: sacalo de algún lado.

**Contraste.** `tinta`, `texto-secundario` y `acero` pasan 4.5:1 sobre `fondo`, `superficie` e `hielo`. El `cian` como texto chico va solo sobre `fondo` o `superficie`; sobre `hielo`, únicamente a 24 px o más. Sobre `violeta-noche`, el acento es `cian-claro`.

**Tema oscuro.** El fondo pasa a un violeta casi negro (#120D22), el texto a blanco violáceo y el cian se aclara (#5CC8D7). `violeta-noche` se levanta a #2B1F52 para que los bloques sigan viéndose.

**Estados** (`exito`, `alerta`, `error`) se usan solo para estados reales de sistemas: “en producción”, “pago pendiente”, “falló”. Nunca como decoración.

## Tipografía

Una sola familia, **IBM Plex**, en dos versiones (gratuita, en Google Fonts):

- **IBM Plex Sans** para todo el texto: títulos en Semibold (600) con tracking negativo, texto en Regular (400), botones en Medium (500).
- **IBM Plex Mono** para lo técnico: etiquetas en mayúscula, cifras, stack, URLs y mails en la tarjeta.

Escala: `display` 72 · `h1` 48 · `h2` 32 · `h3` 22 · `body-lg` 20 · `body` 18 · `body-sm` 15 · `label` 13 (mono). Texto corrido a 18/1.6 y como máximo 65 caracteres por línea.

La mono marca lo que es dato verificable. Si algo está en mono, tiene que ser cierto y mostrarse funcionando: “3 ecommerce en producción”, no “+100 clientes felices”.

## Forma y espacio

- Grilla de 4 px. Pasos: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 · 80 (`space-*`).
- Márgenes de página: 80 px en desktop, 16 px mínimo en mobile.
- Esquinas: el símbolo y los bloques de color van rectos (`radius-0`); tarjetas a `radius-sm` o `radius-lg`; botones y chips en píldora (`radius-pill`). La tensión entre lo recto (la marca) y lo redondeado (la interfaz) es parte del sistema.
- Separación con bordes de 1 px en `linea` y cambios de fondo. La única sombra (`shadow-flotante`) es para menús y modales.

## Voz

La firma es **“Software que sostiene.”** La frase de cabecera: **“Un estudio de software ágil, con estándares de empresa grande.”**

- **Directo y sin humo.** Frases cortas. “Las decisiones se toman en el día”, no “brindamos soluciones ágiles”.
- **Cercano pero profesional.** Voseo con clientes locales; español neutro o inglés con los de afuera.
- **Pruebas antes que adjetivos.** Casos reales y cifras reales. No se inventan clientes, equipos ni números.
- **Técnico cuando hace falta**, explicado en simple.
- **Fuera:** “soluciones innovadoras”, “disruptivo”, “somos apasionados”, “mentalidad de dueño” y cualquier frase que podría decir cualquier empresa.

## Nesys y TrickApp

TrickApp es la marca cálida (verde paño, rojo, dorado); Nesys es la marca sobria que la respalda. Nunca se mezclan paletas.

- En TrickApp, Nesys aparece solo en el pie: “Un producto de” + símbolo en su versión sobre fondo de color (cuadrado blanco, n en el verde de TrickApp) + “nesys” en blanco.
- En la web de Nesys, TrickApp aparece con su propio logo y colores, dentro de una tarjeta neutra (`superficie` + `linea`).
- El violeta noche y el verde paño están lejos en el círculo cromático: puestos lado a lado, cada marca se distingue sin chocar.

## Aplicaciones

- **Tarjeta personal** (85 × 55 mm): frente `violeta-noche` con el logo horizontal en blanco centrado; dorso `fondo` con nombre (`h3`), cargo (`acero`) y mail y web en `code`.
- **Web** (nesys.com.ar): menú blanco con el logo horizontal con símbolo grande y borde inferior `linea`; portada en `superficie` con `display` + `body-lg` + botón principal “Conocé TrickApp” y secundario “Ver casos”.
- **Avatar de redes** (LinkedIn, Instagram, GitHub): el símbolo `violeta` a sangre.
- **Favicon**: el símbolo `violeta`, sin margen.
- **Firma de mail**: logo horizontal a 120 px de ancho, nombre, cargo y un link a nesys.com.ar. Sin frases motivacionales.

## Archivos

En esta carpeta:

- `tokens.json`: todos los tokens (colores con tema claro y oscuro, tipografía, espaciado, bordes).
- `tokens.css`: los mismos tokens como variables CSS, listos para importar en la web.
- `logos/svg/`: logo horizontal (color, blanco, sobre violeta, negro) y símbolo (violeta, blanco, cian, TrickApp), con el texto en trazos.
- `logos/favicon/`: `favicon.ico`, `favicon.svg`, PNG de 16 a 512 px y `apple-touch-icon.png`.

Los PNG en alta y los PDF para imprenta están en el paquete `nesys-logo.zip`.

## Pendiente

- [ ] Respuesta del agente de marcas sobre “Nesys” (antes de imprimir nada).
- [x] Exportar el logo horizontal con el texto en trazos (SVG y PDF).
- [ ] Plantillas: firma de mail, propuesta comercial, slides.
- [ ] Ajustar los colores de TrickApp en el pie con sus valores reales.
