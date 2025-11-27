# **Apuntes de Clase – React + TypeScript + Webpack**

---

## **React: Componentes**

React permite crear **componentes reutilizables**.

### Ejemplo: Componente `Timer`

```js
class Timer extends React.Component {
  constructor(props) {
    super(props);
    this.state = { seconds: 0 };
  }

  tick() {
    this.setState((state) => ({
      seconds: state.seconds + 1,
    }));
  }

  componentDidMount() {
    this.interval = setInterval(() => this.tick(), 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return React.createElement("div", null, "Seconds: ", this.state.seconds);
  }
}

const root = ReactDOM.createRoot(document.getElementById("timer-example"));
root.render(React.createElement(Timer, null));
```

---

## **DOM Real vs Virtual DOM**

### **Real DOM**

* Es la estructura **real** del documento en el navegador.
* Modificarlo es **costoso**: recalcula estilos, layout y vuelve a pintar.

### **Virtual DOM**

* Copia **liviana** del DOM real usada por React.
* React modifica primero el Virtual DOM.
* Compara cambios → actualiza **solo lo necesario** en el DOM real.
* Aporta **rendimiento**.

---

## **Babel**

* Transpila código moderno a una versión compatible con la mayoría de navegadores.
* Similar a TypeScript: tiene su config (`babel.config.json`).

### Flujo típico:

```
index.ts --(tsc)--> index.js --(Babel)--> index.js compatible
```

---

## **TypeScript + React**

* TypeScript puede transpilar JSX.
* Se usa el `tsconfig.json` para configurar el proceso.

### Configuración típica:

* `esModuleInterop: true`
* `jsx: "react"`
* `target: ...`
* `include: ["src/**/*.ts"]`

Debemos instalar los tipos:
`@types/react` y `@types/react-dom`.

Problema: los `require`/`import` no funcionan directo en el navegador → necesitamos **Webpack**.

---

# **Webpack**

## ¿Qué es?

Empaquetador de módulos: une todo el proyecto en un archivo final (`bundle.js`).

### Permite:

* Resolver `import`/`require`
* Usar TS, JSX, imágenes, CSS
* Optimizar para producción
* Estructurar proyecto modular

---

## Instalación básica

```bash
npm install --save-dev webpack webpack-cli
```

### Ejemplo mínimo

```js
const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/index.ts',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
};
```

---

# **TypeScript Loader (ts-loader)**

## Instalación

```bash
npm install --save-dev typescript ts-loader
```

### `tsconfig.json` recomendado

```json
{
  "compilerOptions": {
    "outDir": "./dist/",
    "noImplicitAny": true,
    "module": "es6",
    "target": "es5",
    "jsx": "react",
    "allowJs": true,
    "moduleResolution": "node"
  }
}
```

### `webpack.config.js` recomendado

```js
const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/index.ts',
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
  },
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
};
```

---

# **Transpilado y uso**

1. Escribís tu código en `src/`.
2. Webpack transpila + empaqueta.
3. El archivo final es:
   **`dist/bundle.js`**
4. Ese es el script que incluís en `index.html`.

Opcional:

```js
watch: true
```

(permite recompilar automáticamente)

---

# **Cross-env**

Sirve para definir variables de entorno como `NODE_ENV` (desarrollo / producción).

## Instalación

```bash
pnpm add cross-env --save-dev
```

## Scripts

```json
{
  "scripts": {
    "dev": "cross-env NODE_ENV=development webpack --watch",
    "build": "cross-env NODE_ENV=production webpack"
  }
}
```

## Ejemplo práctico

```js
const liveServer = require("live-server");

if (process.env.NODE_ENV === "development") {
  liveServer.start({
    root: "./",
    file: "index.html",
  });
}
```