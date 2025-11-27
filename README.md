# React

React nos permite hacer y reutilizar componentes. 

**Ejemplo:**
```js
// Creamos un Componente de React Timer que extiende a React.Component  
class Timer extends React.Component {
  
  // Contructor de timer.
  constructor(props) {
    super(props);

    // Ese objeto state dentro del componente es el estado del componente. En ese objeto vamos a guardar todos los datos que tengamos que preservar durante las distintas re-impresiones (re-rendering) de nuestro componente.
    this.state = {
      seconds: 0,
    };
  }

  // Funcion tick para aumentar los segundos del state.
  tick() {
    this.setState((state) => ({
      seconds: state.seconds + 1,
    }));
  }

  
  // Funcion auxiliar para llamar a tick cada 1 segundo.
  componentDidMount() {
    this.interval = setInterval(() => this.tick(), 1000);
  }

  // Funcion para resetear el intervalo.
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Render del componente.
  render() {
    return React.createElement("div", null, "Seconds: ", this.state.seconds);
  }
}

// Buscamos un root en el html
const root = ReactDOM.createRoot(document.getElementById('timer-example'));

// Hacemos un render del componente dentro del root
root.render(React.createElement(Timer, null));
```
## Real DOM

- Es la representación real de la estructura de tu página web en el navegador.
- Cada vez que cambias algo en el Real DOM, el navegador tiene que volver a renderizar toda la página, lo que puede ser lento y poco eficiente.

## Virtual DOM

- Es una copia ligera del Real DOM que React utiliza para optimizar el rendimiento.
- Cuando se hacen cambios, React primero actualiza el Virtual DOM. Luego, compara (reconciliación) el Virtual DOM con el Real DOM para ver qué ha cambiado.
- Solo actualiza las partes del Real DOM que realmente han cambiado, lo que hace que la aplicación sea más rápida y eficiente.

## Babel

Babel al igual que typeScript transpila el codigo producido, para que pueda correr en la mayoria de los navegadores y en la mayoria de las versiones de los navegadores. 

Al igual que typeScript que tiene un `tsconfig.json`, Babel tambien posee un `babel.config.json` donde se le puede decir que version de compilado, que directorio tomar y donde arrojarlo. 

El procedimiento con el uso de babel es el siguiente:
```node
------------                    ------------          ------------
| index.ts | -TypeScript (tsc)->| index.js | -Babel-> | index.js |
------------                    ------------          ------------
```

## TypeScript y React

TypeScript logra transpilar de jsx a javaScript normal, de esa manera podes usar tambien el `tsconfig.json`.
Datos del compiler option:
- compilerOptions:
  - target:...,
  - esModuleInterop: true, //<-- Muy importante
  - jsx: "react",
- include: ["src/**/*.ts"]
Para usar typeScript con reac debemos usar `@types/react` para que pueda leer los tipos. Pero hay un gran problema al trnaspilar con typeScript que hay problemas con los requieres en el navegador.

## Webpack

### Introduccion 

Para estos problemas de requiere es que se invento webpack como lo dice en su pagina:

> “En esencia, webpack es un empaquetador de módulos estáticos para aplicaciones JavaScript modernas. Cuando webpack procesa tu aplicación, crea internamente un gráfico de dependencia a partir de uno o más puntos de entrada y luego combina cada módulo que su proyecto necesita en uno o más paquetes, que son archivos estáticos que podés usar en tu navegador.”

De esta manera webpack permite solucionar el problema con los requiere y mas. Incluso pudiendo hacer imports de imagenes .png incluso css, claro todo esto mediante la utilizacion del pluggin correcto.
Los pluggins o loaders básicamente le dicen a webpack como procesar distinto tipo de archivos. En nuestro caso además de empaquetar todo con webpack necesitamos hacer la traducción de JSX a javascript asi que vamos a usar webpack en combinación con el loader de typescript.

### Instalacion

```node
npm install --save-dev webpack webpack-cli
```

Para configurar webpack requerimos de un archivo `webpack.config.js` de esta manera podemos comenzar a hacer cosas. Este siguiente webpack.config es simplemente un ejemplo mas no un template, [mas abajo hay uno template para el uso de webpack con typeScript](#loader-typescript).

```js
const path = require('path');

module.exports = {
  mode:'development', // o 'production'
  entry: './src/index.ts',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
  },
}
```
### Loader TypeScript

Loader de typeScript primero que nada debemos instalar:

```node
npm install --save-dev typescript ts-loader
```

`tsconfig.ts `recomendado por webpack:

```js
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
webpack.config.js recomendado:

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

### Transpilado y uso

Luego de la configuraciones codeamos como normalmente lo hariamos y luego traspilamos el codigo, en nuestro caso el
codigo transpilado pasara a la carpeta dist a un archivo bundler.js eso bundler.js es el que debemos importar en nuestro index.html luego con live-server u otra herramienta levantamos la pagina.

Tambien podemos agregar al module.exports un campo `watch: true,` que lo que hace es el mismo uso ue nodemon.

### Cross-env

A webpack se le pueden pasar variables de entorno como por ejemplo "NODE_ENV" la idea es que esta variable lo que indique es si estamos en modo development o production. 

```node
pnpm add cross-env --save-dev
```
En el package.json:

```js
{
  "scripts": {
    "dev": "cross-env NODE_ENV=development webpack --watch",
    "build": "cross-env NODE_ENV=production webpack"
  }
}
```

De esta manera podriamos usarlo asi:
```js
const liveServer = require("live-server");
const dev = process.env.NODE_ENV == "development";
if(dev){
  liveServer.start({
    root: "./",
    file: "index.html"
  });
}

```