import Afip from '@afipsdk/afip.js';
import { z } from 'zod';

export const certificateRequestSchema = z.object({
  cuit: z.string().regex(/^\d{11}$/, 'El CUIT debe tener 11 dígitos.'),
  username: z.string().regex(/^\d{11}$/, 'El usuario ARCA debe ser un CUIT de 11 dígitos.'),
  password: z.string().min(1, 'Ingresá la contraseña de ARCA.').max(256),
  alias: z.string().regex(/^[a-zA-Z0-9]+$/, 'El alias debe ser alfanumérico.').min(1).max(50),
  environment: z.enum(['homologacion', 'produccion'])
});

export type CertificateRequest = z.infer<typeof certificateRequestSchema>;

export type CertificateResult = {
  id?: string;
  status: string;
  cert?: string;
  key?: string;
  message?: string;
};

type AutomationResponse = {
  id?: string;
  status?: string;
  data?: { cert?: string; key?: string; message?: string };
};

export async function generateCertificate(
  request: CertificateRequest,
  accessToken: string
): Promise<CertificateResult> {
  const automation = request.environment === 'produccion' ? 'create-cert-prod' : 'create-cert-dev';
  const afip = new Afip({ access_token: accessToken });
  const response = (await afip.CreateAutomation(automation, {
    cuit: request.cuit,
    username: request.username,
    password: request.password,
    alias: request.alias
  }, true)) as AutomationResponse;

  return {
    id: response.id,
    status: response.status ?? 'unknown',
    cert: response.data?.cert,
    key: response.data?.key,
    message: response.data?.message
  };
}
