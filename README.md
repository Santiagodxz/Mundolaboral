# Mundolaboral

Plataforma web para que estudiantes colombianos practiquen entrevistas de trabajo antes de enfrentarse a las empresas. Los ejercicios se apoyan en leyes, sentencias, datos y guías de Colombia.

## Qué se puede practicar

- **Turno del día:** seis ejercicios cortos, uno por área. Lo que se falla vuelve a aparecer en los días siguientes.
- **Seis áreas:** respuestas de entrevista, método STAR, casos de trabajo, derechos al buscar empleo, ofertas y hoja de vida, y pruebas psicotécnicas.
- **Reto de 3 minutos:** series, figuras, porcentajes, códigos, analogías y lógica contra reloj. Las series, figuras, porcentajes y códigos se generan al momento, así que siempre son distintos.
- **Simulador de entrevista:** varios entrevistadores, uno de ellos en inglés. Lee las preguntas en voz alta, permite responder por escrito o grabándose, y repregunta cuando falta información.
- **Banco de 70 preguntas:** qué quieren saber, cómo armar la respuesta, un ejemplo y qué evitar.
- **Mis historias:** experiencias propias organizadas en situación, tarea, acción y resultado.
- **Guía:** etapas de un proceso de selección, derechos, calculadora de salario 2027, lista para el día de la entrevista y fuentes.
- **Plan por fecha:** con la fecha de la entrevista se arma un plan día por día.

## Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org) 24 o 26.

```bash
npm install
npm run dev
```

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Abre la plataforma en modo desarrollo |
| `npm test` | Revisa el contenido, los generadores y la lógica |
| `npm run build` | Genera la versión para publicar en `dist/` |
| `npm run preview` | Muestra la versión de `dist/` |
| `npm run publicar` | Prueba, compila y publica en GitHub Pages |

## Publicación

```bash
npm run publicar
```

Ejecuta las pruebas, compila y sube el resultado a la rama `gh-pages`, que es la que muestra GitHub Pages. Si algo falla, la versión publicada no cambia. Guarda antes tus cambios en un commit.

Solo hay que activarlo una vez: en el repositorio, **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `gh-pages`, carpeta `/ (root)`.

La carpeta `dist/` son archivos estáticos, así que también funciona en Netlify, Vercel o cualquier servidor web.

## Datos de quien practica

No hay cuentas ni servidor. El progreso se guarda en el navegador y se puede descargar o cargar desde **Tu progreso**. Las grabaciones de voz se quedan en la memoria del dispositivo y se borran al pasar de pregunta.

## Cómo está organizado

```
src/
  data/         Preguntas, ejercicios y fuentes
  lib/          Repaso espaciado, generadores, análisis de respuestas, salario, plan
  componentes/  Piezas de la interfaz
  paginas/      Una por pantalla
  estilos/      Colores, tipografía y diseño
tests/          Pruebas
```

### Agregar ejercicios

Cada archivo `src/data/ej*.ts` es una lista. Copia un ejercicio parecido, cambia el `id` y el texto, y ejecuta `npm test`: avisa si falta algo, si un `id` se repite o si la respuesta correcta se adivina por ser la más larga.

### Actualizar cada año

1. Cambia el salario mínimo, el auxilio de transporte y las tarifas en `PARAMETROS`, dentro de `src/lib/salario.ts`.
2. Revisa las normas de `src/data/fuentes.ts` y actualiza `FECHA_CONSULTA`.
3. Busca en `src/` el año anterior para corregir los textos que lo mencionen.

## Alcance

El contenido es educativo y no reemplaza una asesoría jurídica. La revisión de respuestas busca pistas en las palabras (cifras, acciones, resultado, muletillas): no entiende el contenido ni califica a la persona.
