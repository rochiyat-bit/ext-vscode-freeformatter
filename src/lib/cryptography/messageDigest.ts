import * as crypto from 'crypto';
import { HashOptions } from '../../models/types';

export class MessageDigest {
  public static generateHash(content: string, options: HashOptions): string {
    const { algorithm, encoding = 'hex' } = options;

    try {
      const hash = crypto.createHash(algorithm);
      hash.update(content);

      return hash.digest(encoding as any);
    } catch (error) {
      throw new Error(`Hash generation failed: ${(error as Error).message}`);
    }
  }

  public static generateHMAC(content: string, secret: string, algorithm: string = 'sha256', encoding: 'hex' | 'base64' = 'hex'): string {
    try {
      const hmac = crypto.createHmac(algorithm, secret);
      hmac.update(content);

      return hmac.digest(encoding);
    } catch (error) {
      throw new Error(`HMAC generation failed: ${(error as Error).message}`);
    }
  }
}
