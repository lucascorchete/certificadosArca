# Certificados ARCA

Aplicación web mínima para solicitar certificados digitales de ARCA desde un servidor Node.js. Usa las automatizaciones de [Afip SDK](https://afipsdk.com/docs/automations/create-cert-dev/) sin exponer su token al navegador.

## Características

- Formulario para CUIT, usuario ARCA, contraseña, alias y ambiente.
- Homologación: `create-cert-dev`; Producción: `create-cert-prod`.
- Validación de entradas, límite de solicitudes, cabeceras de seguridad y límite de tamaño del cuerpo.
- Las credenciales ARCA no se guardan ni se escriben en logs. El token de Afip SDK vive sólo en el servidor.
- Descargas locales de `.crt` y `.key` tras completar el proceso. No se persiste la clave privada en el servidor.

## Requisitos

- Node.js 20 o superior.
- Un token de acceso de Afip SDK.

## Inicio

```bash
cp .env.example .env
npm install
npm run dev
```

Completá `AFIP_SDK_ACCESS_TOKEN` en `.env`, sin comillas ni espacios, y abrí `http://localhost:3000`.

## Validación y publicación

```bash
npm run lint
npm test
npm run build
```

## Seguridad

Ejecutá la aplicación siempre detrás de HTTPS al utilizar cuentas reales. Los archivos de certificado y clave son material sensible: descargalos inmediatamente y guardalos en un sistema de secretos o ubicación cifrada. Nunca confirmes `.env`, `.key`, `.crt` ni `.pem` en Git.

## API

`POST /api/certificates` recibe:

```json
{ "cuit": "20111111112", "username": "20111111112", "password": "…", "alias": "miCert", "environment": "homologacion" }
```

La respuesta exitosa incluye `status`, `id`, `cert` y `key` sólo para que el navegador cree las descargas locales. Las fallas de validación devuelven `400`; una automatización no completada devuelve `422`.
