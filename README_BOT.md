# 🚗 Bot de Reservas de Transporte - WhatsApp

Sistema automatizado de reservas de transporte para WhatsApp utilizando `whatsapp-web.js` y `@bot-whatsapp`.

## 📋 Características

- ✅ Agendar traslados a diferentes circuitos
- ✅ Consultar detalles de reserva
- ✅ Consultar ubicación en tiempo real del vehículo
- ✅ Gestión de disponibilidad por horarios
- ✅ Soporte para múltiples circuitos y destinos
- ✅ Sistema modular y fácil de mantener

## 📁 Estructura del Proyecto

```
base-wweb-mongo/
├── app.js                      # Archivo principal
├── config/
│   └── circuitos.js           # Configuración de circuitos y destinos
├── flows/                     # Flujos conversacionales organizados
│   ├── agendar.flow.js       # Flujo para agendar traslados
│   ├── circuitos.flow.js     # Flujo de selección de circuitos
│   ├── confirmacion.flow.js  # Flujo de confirmación de reserva
│   ├── consulta.flow.js      # Flujo de consulta de reservas
│   ├── fechas.flow.js        # Flujo de selección de fechas/horarios
│   ├── personas.flow.js      # Flujo de selección de personas
│   └── ubicacion.flow.js     # Flujo de consulta de ubicación
└── services/
    └── reservaService.js      # Servicio para gestionar reservas
```

## 🚀 Instalación

1. **Instalar dependencias:**

```bash
npm install
```

2. **Configurar el bot:**

   - Edita `config/circuitos.js` para configurar tus circuitos y destinos
   - Actualiza el teléfono de contacto y nombre de empresa

3. **Ejecutar el bot:**

```bash
npm start
```

4. **Escanear el código QR:**
   - Abre http://localhost:3000 en tu navegador
   - Escanea el código QR con WhatsApp

## 🔧 Configuración

### Circuitos y Destinos

Edita `config/circuitos.js` para configurar tus circuitos:

```javascript
const CIRCUITOS = {
  CIRCUITO_1: {
    id: 1,
    nombre: "Circuito 1 (Apodaca)",
    destinos: ["Destino A", "Destino B", ...],
    descripcion: "Descripción del circuito"
  },
  // ... más circuitos
};
```

### Configuración General

```javascript
const CONFIGURACION = {
  TELEFONO_CONTACTO: "8111111111",
  NOMBRE_EMPRESA: "YYY",
  MAX_PERSONAS_ESTANDAR: 4,
};
```

## 💾 Base de Datos

### Opción Actual: MockDB (Memoria)

El bot actualmente usa `MockDB` que almacena datos en memoria. Los datos se pierden al reiniciar.

### Migrar a MongoDB

1. **Asegúrate de tener MongoDB corriendo:**

```bash
# Windows con MongoDB instalado
net start MongoDB
```

2. **Actualiza `app.js`:**

```javascript
// Cambiar:
const MockDB = require("@bot-whatsapp/database/mock");
const adapterDB = new MockDB();

// Por:
const MongoAdapter = require("@bot-whatsapp/database/mongo");
const adapterDB = new MongoAdapter({
  dbUri: "mongodb://0.0.0.0:27017",
  dbName: "db_bot",
});
```

3. **Actualiza `services/reservaService.js`:**
   - Implementa las funciones de consulta a MongoDB
   - Usa el adaptador de base de datos para guardar y consultar reservas

## 📱 Flujo de Uso

### 1. Menú Principal

```
1️⃣ Agendar un traslado
2️⃣ Consultar detalles de mi reserva
3️⃣ Consultar ubicación actual de mi vehículo
```

### 2. Agendar Traslado

1. Seleccionar número de personas (1-4)
2. Elegir circuito de destino
3. Ver destinos disponibles en el circuito
4. Confirmar circuito
5. Seleccionar semana del viaje
6. Elegir día específico
7. Seleccionar horario disponible
8. Confirmar reserva y recibir número de confirmación

### 3. Consultar Reserva

- Proporcionar número de reserva (6 dígitos)
- Ver detalles de la reserva

### 4. Consultar Ubicación

- Proporcionar número de reserva
- Ver ubicación actual del vehículo y tiempo estimado

## 🛠️ Personalización

### Agregar Nuevos Circuitos

1. Edita `config/circuitos.js`
2. Agrega un nuevo objeto de circuito con id, nombre, destinos y descripción
3. Actualiza `flows/circuitos.flow.js` para incluir el nuevo flujo

### Modificar Horarios Disponibles

Edita `services/reservaService.js` para conectar con tu sistema de gestión de horarios:

```javascript
async obtenerHorariosDisponibles(circuitoId, diaId, numPersonas) {
  // Implementa tu lógica de consulta aquí
  return await consultarHorarios(circuitoId, diaId);
}
```

## 🐛 Solución de Problemas

### Error: Cannot read properties of undefined (reading 'getPrevByNumber')

✅ **Solucionado:** Asegúrate de que el adaptador de base de datos esté configurado en `createBot`.

### Error: Package subpath './memory' is not defined

✅ **Solucionado:** Usa `@bot-whatsapp/database/mock` en lugar de `memory`.

### El bot no responde

- Verifica que el código QR haya sido escaneado correctamente
- Revisa los logs en la consola
- Asegúrate de que WhatsApp Web esté funcionando

## 📞 Soporte

Para soporte adicional, contacta al teléfono configurado en `CONFIGURACION.TELEFONO_CONTACTO`.

## 📄 Licencia

ISC

---

Desarrollado con ❤️ para gestión de transporte eficiente
