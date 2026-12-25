#!/bin/sh
# Une las partes en un único archivo listo para subir a cualquier web
cd "$(dirname "$0")" && { cat 1.html 2.js 3.js 4.js; printf '</script>\n</body>\n</html>\n'; } > ../index.html
