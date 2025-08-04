# Eventos App - React Native + Expo

Una aplicación móvil completa para explorar, crear y gestionar eventos. Desarrollada con React Native y Expo, con una arquitectura modular y componentes reutilizables.

## 🚀 Características

### Funcionalidades Principales
- **Autenticación de usuarios** con JWT
- **Exploración de eventos** con búsqueda y filtros
- **Creación y edición de eventos** (CRUD completo)
- **Inscripción/desinscripción** a eventos
- **Gestión de ubicaciones** de eventos
- **Perfil de usuario** con eventos creados
- **Navegación intuitiva** con tabs y stack navigation

### Interfaz de Usuario
- **Diseño Material Design** con React Native Paper
- **Componentes reutilizables** y modulares
- **Estados de carga** y manejo de errores
- **Pull-to-refresh** y paginación infinita
- **Búsqueda en tiempo real**
- **Responsive design** para diferentes tamaños de pantalla

## 🛠 Tecnologías Utilizadas

### Core
- **React Native** - Framework principal
- **Expo** - Plataforma de desarrollo
- **React Navigation** - Navegación entre pantallas
- **React Native Paper** - Componentes de UI

### Estado y Datos
- **React Context API** - Estado global
- **Axios** - Cliente HTTP
- **Expo Secure Store** - Almacenamiento seguro

### Utilidades
- **@react-native-community/datetimepicker** - Selector de fechas
- **@expo/vector-icons** - Iconografía
- **react-native-modal** - Modales

## 📁 Estructura del Proyecto

```
src/
├── components/           # Componentes reutilizables
│   ├── common/          # Componentes base
│   │   ├── ActionButton.js
│   │   ├── CapacityIndicator.js
│   │   ├── EmptyState.js
│   │   ├── EnrollmentButton.js
│   │   ├── InfoRow.js
│   │   ├── LoadingScreen.js
│   │   ├── SearchBar.js
│   │   ├── TagsContainer.js
│   │   └── index.js
│   ├── EventCard.js     # Tarjeta de evento
│   ├── EventList.js     # Lista de eventos
│   └── index.js
├── constants/           # Constantes globales
│   ├── colors.js       # Paleta de colores
│   └── index.js
├── contexts/           # Contextos de React
│   ├── AuthContext.js  # Autenticación
│   ├── EventContext.js # Gestión de eventos
│   └── index.js
├── screens/            # Pantallas de la aplicación
│   ├── CreateEventScreen.js
│   ├── EditEventScreen.js
│   ├── EventDetailScreen.js
│   ├── EventLocationsScreen.js
│   ├── EventsListScreen.js
│   ├── HomeScreen.js
│   ├── LoginScreen.js
│   ├── MyEventsScreen.js
│   ├── ProfileScreen.js
│   ├── RegisterScreen.js
│   └── index.js
├── services/           # Servicios de API
│   └── api.js
├── utils/              # Utilidades
│   ├── formatters.js   # Funciones de formateo
│   └── index.js
└── App.js             # Componente raíz
```

## 🎨 Arquitectura de Componentes

### Componentes Base (common/)
- **InfoRow**: Fila de información con icono y texto
- **TagsContainer**: Contenedor de etiquetas con límite visual
- **EnrollmentButton**: Botón de inscripción/desinscripción
- **CapacityIndicator**: Indicador de capacidad con porcentaje
- **LoadingScreen**: Pantalla de carga reutilizable
- **EmptyState**: Estado vacío personalizable
- **SearchBar**: Barra de búsqueda estilizada
- **ActionButton**: Botón de acción flotante (FAB)

### Componentes Específicos
- **EventCard**: Tarjeta de evento con información completa
- **EventList**: Lista de eventos con paginación y refresh

### Características de los Componentes
- **Props tipadas** con validación
- **Estilos centralizados** en constants/colors.js
- **Funciones utilitarias** en utils/formatters.js
- **Reutilización máxima** con configuración flexible
- **Manejo de estados** de carga y error
- **Accesibilidad** con labels y feedback táctil

## 🔧 Configuración

### Prerrequisitos
- Node.js (v14 o superior)
- npm o yarn
- Expo CLI
- Android Studio / Xcode (para desarrollo nativo)

### Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd eventos-app
```

2. **Instalar dependencias**
```bash
npm install
# o
yarn install
```

3. **Configurar variables de entorno**
```bash
# Crear archivo .env en la raíz
API_BASE_URL=http://localhost:3000
```

4. **Ejecutar la aplicación**
```bash
# Desarrollo
npm start
# o
expo start

# Producción
expo build:android
expo build:ios
```

## 📱 Pantallas Principales

### Autenticación
- **LoginScreen**: Inicio de sesión con validación
- **RegisterScreen**: Registro de usuarios con validación

### Navegación Principal
- **HomeScreen**: Hub principal con tabs
- **EventsListScreen**: Lista de eventos con búsqueda
- **EventDetailScreen**: Detalle completo del evento
- **MyEventsScreen**: Eventos creados por el usuario
- **ProfileScreen**: Perfil del usuario

### Gestión de Eventos
- **CreateEventScreen**: Formulario de creación
- **EditEventScreen**: Formulario de edición
- **EventLocationsScreen**: Gestión de ubicaciones

## 🔌 Endpoints de API

### Autenticación
- `POST /api/user/login` - Inicio de sesión
- `POST /api/user/register` - Registro de usuario

### Eventos
- `GET /api/event/` - Lista paginada de eventos
- `GET /api/event/{id}` - Detalle de evento
- `POST /api/event/` - Crear evento
- `PUT /api/event/` - Actualizar evento
- `DELETE /api/event/{id}` - Eliminar evento

### Inscripciones
- `POST /api/event/{id}/enrollment/` - Inscribirse
- `DELETE /api/event/{id}/enrollment/` - Cancelar inscripción

### Ubicaciones
- `GET /api/event-location/` - Lista de ubicaciones
- `GET /api/event-location/{id}` - Detalle de ubicación
- `POST /api/event-location/` - Crear ubicación

## 🎨 Características de UI/UX

### Diseño
- **Material Design** con React Native Paper
- **Paleta de colores** centralizada y consistente
- **Tipografía** jerárquica y legible
- **Espaciado** uniforme y responsive

### Interacciones
- **Feedback táctil** en todos los elementos interactivos
- **Estados de carga** con indicadores visuales
- **Manejo de errores** con alertas informativas
- **Navegación fluida** entre pantallas

### Accesibilidad
- **Labels descriptivos** para lectores de pantalla
- **Contraste adecuado** en textos e iconos
- **Tamaños de toque** apropiados para móviles
- **Navegación por teclado** (donde aplica)

## 🔧 Configuración Adicional

### URL de API
Modificar en `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://tu-api-url.com';
```

### Configuración de Expo
Modificar en `app.json`:
```json
{
  "expo": {
    "name": "Eventos App",
    "slug": "eventos-app",
    "version": "1.0.0"
  }
}
```

## 🐛 Solución de Problemas

### Errores Comunes

1. **Error de dependencias**
```bash
npm install --force
# o
expo install --fix
```

2. **Error de Metro bundler**
```bash
expo start --clear
```

3. **Error de API**
- Verificar que el backend esté ejecutándose
- Revisar la URL en `src/services/api.js`
- Verificar el token de autenticación

### Desarrollo

1. **Modo desarrollo**
```bash
expo start
```

2. **Modo producción**
```bash
expo build:android
expo build:ios
```

## 📝 Notas de Desarrollo

### Mejores Prácticas Implementadas
- **Componentes modulares** y reutilizables
- **Separación de responsabilidades** clara
- **Manejo de estado** centralizado
- **Validación de formularios** robusta
- **Manejo de errores** consistente
- **Código limpio** y bien documentado

### Estructura de Datos
- **Eventos**: Información completa con ubicación y creador
- **Usuarios**: Datos de autenticación y perfil
- **Ubicaciones**: Información geográfica y capacidad
- **Inscripciones**: Relación usuario-evento con estado

### Patrones de Diseño
- **Context API**: Para estado global
- **Custom Hooks**: Para lógica reutilizable
- **Component Composition**: Para flexibilidad
- **Prop Drilling**: Minimizado con contextos

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE.md](LICENSE.md) para detalles.

## 📞 Contacto

- **Desarrollador**: [Tu Nombre]
- **Email**: [tu-email@ejemplo.com]
- **Proyecto**: [https://github.com/usuario/eventos-app]

---

**Nota**: Esta aplicación requiere un backend compatible con los endpoints especificados. Asegúrate de tener el servidor ejecutándose antes de probar la aplicación móvil. 