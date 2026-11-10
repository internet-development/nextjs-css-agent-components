import type { NextApiRequest, NextApiResponse } from 'next';
import * as Server from '@common/server';

export default async function apiAESTest(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  await Server.cors(req, res);

  const originalMessage = 'hey there, friend';
  const encryptedOriginalMessage = await Server.encrypt(originalMessage);
  const decryptedOriginalMessage = await Server.decrypt(encryptedOriginalMessage);

  res.json({
    success: true,
    originalMessage,
    encryptedOriginalMessage,
    decryptedOriginalMessage,
  });
}
