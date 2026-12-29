# API de campañas

API REST con NestJS, TypeScript, TypeORM y SQLite a través de SQL.js. Incluye documentación interactiva en Swagger y pruebas con Jest y Supertest.

## Ejecución local

Con Node.js 22 o 24 y npm, ejecuta desde la raíz del repositorio

```sh
npm ci
npm run build
npm start
```

Abre [Swagger](http://127.0.0.1:3000/docs), despliega `POST /campaigns` y pulsa **Execute**. Usa el `id` que recibas para probar las demás operaciones. El contrato OpenAPI está en [docs-json](http://127.0.0.1:3000/docs-json).

El puerto predeterminado es 3000 y se puede cambiar con `PORT`. Los datos se guardan en `campaigns.sqlite`. El esquema se crea automáticamente en el entorno local.

## Crear una campaña

Envía este cuerpo como `application/json` a `POST /campaigns`. Si la fecha del ejemplo ya pasó, usa una fecha futura.

```json
{
  "campaignName": "Promo Cyber Monday",
  "sellerId": 98421,
  "amount": 150000,
  "currency": "CLP",
  "status": "ACTIVE",
  "expirationDate": "2027-06-10T14:30:00Z",
  "description": "Descuentos de Cyber Monday"
}
```

### Decisiones sobre el JSON

- Se mantienen los nombres en inglés y en camelCase. `moneda` pasa a `currency` y `expiration_date` a `expirationDate`.
- La API asigna `id` y `createdAt` y los devuelve en la respuesta. Estos campos son de solo lectura.
- El ejemplo original tenía la misma fecha de creación y de vencimiento. La API exige que la fecha de vencimiento sea futura. Acepta ISO 8601 con zona horaria y devuelve las fechas en UTC. El ejemplo asume UTC.
- `sellerId` y `amount` son enteros positivos. El monto se expresa en la unidad mínima de la moneda, por ejemplo, 150000 pesos para CLP. La moneda usa ISO 4217 y el estado admite `ACTIVE` o `INACTIVE`.
- Solo `description` es opcional. Se puede borrar enviando `null`.

## Operaciones

| Método | Ruta | Resultado |
| --- | --- | --- |
| POST | `/campaigns` | 201 con la campaña creada |
| GET | `/campaigns` | 200 con la lista ordenada por id |
| GET | `/campaigns/:id` | 200 con la campaña solicitada |
| PUT | `/campaigns/:id` | 200 con los datos reemplazados. Omitir la descripción la borra |
| PATCH | `/campaigns/:id` | 200 con los cambios aplicados. Conserva los campos omitidos |
| DELETE | `/campaigns/:id` | 204 sin cuerpo |

Para desactivar una campaña envía `{"status":"INACTIVE"}` en un `PATCH`. Los datos inválidos, las propiedades desconocidas y un `PATCH` vacío devuelven 400. Un id válido que no existe devuelve 404.

## Pruebas

Ejecuta `npm run test:all` para correr las pruebas unitarias y HTTP. Las pruebas HTTP usan SQLite en memoria y verifican el ciclo completo del CRUD sin modificar el archivo local.
