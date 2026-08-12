import { describe, expect, it } from 'vitest';
import { certificateRequestSchema } from './certificate.js';

describe('certificate request validation', () => {
  const valid = { cuit: '20111111112', username: '20111111112', password: 'secreta', alias: 'miCert1', environment: 'homologacion' };
  it('accepts a valid request', () => expect(certificateRequestSchema.parse(valid)).toEqual(valid));
  it('rejects an invalid CUIT', () => expect(() => certificateRequestSchema.parse({ ...valid, cuit: '20' })).toThrow());
  it('rejects a non-alphanumeric alias', () => expect(() => certificateRequestSchema.parse({ ...valid, alias: 'mi-cert' })).toThrow());
});
