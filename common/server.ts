import * as Utilities from '@common/utilities';

import AESModule from '@modules/aes';
import Cors from '@modules/cors';

// NOTE(jimmylee)
/*
Some endpoints on https://api.internet.dev require server-side decryption. Without it, you won’t be able to perform actions like password recovery or Google authentication. To enable these features, you’ll need to set two environment variables with the correct values, and have an active partnership with us.

When we built this open-source template for learning purposes, we aimed to make it fully open and accessible. However, since we are also running a service, certain restrictions are necessary. We appreciate your understanding.

API_AES_KEY=
API_IV_KEY=
*/

function getCipher() {
  if (Utilities.isEmpty(process.env.API_AES_KEY)) {
    throw new Error('process.env.API_AES_KEY is undefined. Please set the environment variable.');
  }

  if (Utilities.isEmpty(process.env.API_IV_KEY)) {
    throw new Error('process.env.API_IV_KEY is undefined. Please set the environment variable.');
  }

  const aesKey = AESModule.utils.utf8.toBytes(process.env.API_AES_KEY);
  const ivBytes = AESModule.utils.hex.toBytes(Buffer.from(process.env.API_IV_KEY as string, 'base64').toString('hex'));

  return new AESModule.ModeOfOperation.ctr(aesKey, new AESModule.Counter(ivBytes));
}

export function encrypt(message) {
  const target = AESModule.utils.utf8.toBytes(message);
  const bytes = getCipher().encrypt(target);

  return AESModule.utils.hex.fromBytes(bytes);
}

export function decrypt(hex) {
  const encryptedBytes = AESModule.utils.hex.toBytes(hex);
  const decryptedBytes = getCipher().decrypt(encryptedBytes);

  return AESModule.utils.utf8.fromBytes(decryptedBytes);
}

export function initMiddleware(middleware) {
  return (req, res) =>
    new Promise((resolve, reject) => {
      middleware(req, res, (result) => {
        if (result instanceof Error) {
          return reject(result);
        }
        return resolve(result);
      });
    });
}

export const cors = initMiddleware(
  Cors({
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  })
);

async function getViewer(key): Promise<Record<string, any> | null> {
  if (Utilities.isEmpty(key)) {
    return null;
  }

  try {
    const response = await fetch('https://api.internet.dev/api/users/viewer', {
      method: 'PUT',
      headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' },
    });
    const result = await response.json();
    if (result && result.viewer) {
      return result.viewer;
    }
  } catch (e) {}

  return null;
}

export async function setup(context): Promise<{ sessionKey?: any; viewer?: Record<string, any> | null }> {
  const sessionKey = context.req.cookies['sitekey'] || '';
  const viewer = await getViewer(sessionKey);

  return { sessionKey, viewer };
}

export async function tryKeyWithoutCookie(key): Promise<{ sessionKey?: any; viewer?: Record<string, any> | null }> {
  const viewer = await getViewer(key);

  return { sessionKey: key, viewer };
}
