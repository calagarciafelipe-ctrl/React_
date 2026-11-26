# Sazón Tolima (CookBook · React 19)

Recetario web de cocina tolimense: explorar, buscar, publicar, editar, eliminar y marcar favoritas.

## Instalar y ejecutar
```
npm create vite@latest sazon-tolima   # React + JavaScript
cd sazon-tolima
npm install react-router react-icons react-toastify react-spinners tailwindcss @tailwindcss/vite
npm install -D json-server@beta
```
Copia `src/`, `db.json` y `vite.config.js` de esta entrega sobre el proyecto, agrega en `package.json` el script `"server": "json-server --watch db.json --port 5000"` y ejecuta en dos terminales:
```
npm run server   # API en http://localhost:5000
npm run dev      # app en http://localhost:3000
```

## Requisitos implementados
RF-01 a RF-14 (núcleo e intermedio) y RT-01, RT-02, RT-03, RT-05, RT-06.

## Decisiones técnicas
- **Favoritas:** campo `favorite` guardado con `PATCH`, así persisten en `db.json`.
- **RT-01 / RT-02:** `RecipeForm` usa `<form action>` + `useActionState`; `SubmitButton` usa `useFormStatus`.
- **RT-03:** `FavoriteButton` usa `useOptimistic`.
- **RT-05:** cada página declara su `<title>` en el JSX.
- **RT-06:** `Input` recibe `ref` como prop y se usa para enfocar el primer error.

## Problemas encontrados (completa con los tuyos)
1.
2.
3.
