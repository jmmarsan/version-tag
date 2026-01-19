# @hcltech/version-tag

Pequeño componente React para mostrar la versión de tu aplicación.

# Publicación en 

# Instalación

```bash
npm install @hcltech/version-tag
```

# Uso

```jsx
import VersionTag, { VersionTag as VersionTagNamed } from "@hcltech/version-tag";

function App() {
  return (
    <div>
      <VersionTag version="1.2.3" />
      <VersionTagNamed version="2.0.0" prefixText="Release" />
    </div>
  );
}
```