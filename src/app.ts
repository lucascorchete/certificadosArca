import express, { type Request, type Response } from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { ZodError } from 'zod';
import { certificateRequestSchema, generateCertificate } from './certificate.js';

export function createApp(accessToken = process.env.AFIP_SDK_ACCESS_TOKEN) {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(express.json({ limit: '16kb' }));
  app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: 'draft-8', legacyHeaders: false }));
  app.use(express.static('public'));

  app.post('/api/certificates', async (req: Request, res: Response) => {
    try {
      if (!accessToken) {
        return res.status(503).json({ error: 'El servicio no está configurado. Falta AFIP_SDK_ACCESS_TOKEN.' });
      }
      const input = certificateRequestSchema.parse(req.body);
      const result = await generateCertificate(input, accessToken);
      if (result.status !== 'complete' || !result.cert || !result.key) {
        return res.status(422).json({ id: result.id, status: result.status, error: result.message ?? 'ARCA no pudo completar la generación.' });
      }
      return res.json({ id: result.id, status: result.status, cert: result.cert, key: result.key });
    } catch (error) {
      if (error instanceof ZodError) return res.status(400).json({ error: error.issues[0]?.message ?? 'Datos inválidos.' });
      // Nunca registrar request.body: contiene la contraseña de ARCA.
      console.error('Certificate automation failed:', error instanceof Error ? error.message : 'Unknown error');
      return res.status(502).json({ error: 'No se pudo conectar con la automatización de ARCA. Verificá los datos e intentá nuevamente.' });
    }
  });

  return app;
}
