Necesito crear un set de componentes mínimos para poder construir el portfolio, así que voy a redactar el set de componentes que necesito para que lo interpretes y a partir de auqí crees los componentes basándote en estilos de tailwind en componentes .astro, usaremos el directorio /src/components/atoms/*. Los estilos están escritos de forma imprecisa para ello la importancia de que los interpretes y lo translades a clases de tailwind, si tienes duda sobre alguna interpretación, pregunta, no inventes nada. Si falta especificar algo que se me pase, pregunta, no inventes nada.
Referencias:
font-size(xrem) -> clase de tailwind para establecer ese tamaño, no clases arbitriarias (aplica igual a todos los estilos)
black-900 -> La familia de color que elijamos para el texto (gray por ejemplo), pues su variante 900
black-700 -> La familia de color que elijamos para el texto (gray por ejemplo), pues su variante 700

# Texto

## Title (lg - md - sm)

- lg: font-size(3rem), color(black-900), weight(900)
- md: font-size(2.2rem), color(black-900), weight(900)
- sm: font-size(1.8rem), color(black-900), weight(900)

## text (lg - md - sm)

- lg: font-size(1.6rem), color(black-700)
- md: font-size(1.4rem), color(black-700)
- sm: font-size(1.2rem), color(black-700)

# Útiles

## Button style (normal - shadow)

Variantes de estilo: - default: border(black 2px), weight(900), color(black-900), size(texto mediano), px-14px, py-10px - hover(debe ser una variante de estilo añadida, no un :hover): default + shadow( x 2px, y 2px, blur 0)
Variantes de color: - brand: bg(brand), color(black), border-color(black), shadow-color(black) - white: bg(white), color(black), border-color(black), shadow-color(black) - black: bg(black), color(white), border-color(white), shadow-color(white)

## Link

weight(900), color(black-900), size(texto mediano), decoration(underline, 3px thickness, 5px offset, color brand), :hover(5px thickness)

## Tag

texto monoespaciado, border(black 2px), py-4px, px-10px, size(texto mediano)
