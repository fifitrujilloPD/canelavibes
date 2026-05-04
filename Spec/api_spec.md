# API Spec

## Standard

- REST API (NestJS)
- JSON request/response (`Content-Type: application/json`)
- **OpenAPI como fuente de verdad** del contrato: documentación generada o mantenida en sync con los controladores; el cliente y los revisores usan el mismo contrato
- Versioning: `/api/v1`
- **Validación:** DTOs + pipes de Nest; ningún handler asume input válido sin pasar por el DTO
- **Respuestas:** solo los formatos definidos en este documento (éxito y error); no payloads ad-hoc por endpoint
- Errores con **estructura consistente** (misma forma en todo el API)
- Auth: **JWT** (access) y **refresh token** según flujos documentados en OpenAPI (login, refresh, logout)

## Success response

Envelopes de éxito homogéneos para respuestas JSON con cuerpo (listas, objetos o mutaciones):

```json
{
  "success": true,
  "data": {}
}
```

- `data` contiene el recurso o la lista acordada en el schema OpenAPI del endpoint concreto.
- Para respuestas **204 No Content** u omitir cuerpo, no hace falta envelope; debe estar explícito en OpenAPI.

## Error response

Misma envelope en todos los errores con cuerpo JSON:

```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": ["Invalid email"]
  }
}
```

- `message`: mensaje legible para el cliente o para logs (no filtrar datos sensibles).
- `errors`: mapa campo → array de strings; objeto vacío `{}` cuando no aplique validación por campo.

## HTTP status

Usar códigos estándar alineados al significado REST y documentados por operación en OpenAPI (p. ej. `200`, `201`, `400`, `401`, `403`, `404`, `422`, `429`, `500`).
