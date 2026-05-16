import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

export const savePdfLocally = async (pdfBuffer: Buffer, companyName: string): Promise<string> => {
  const safeName = companyName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  const hash = crypto.randomBytes(4).toString('hex');
  const fileName = `${safeName}_audit_${hash}.pdf`;
  
  const dirPath = path.join(process.cwd(), 'tmp', 'reports');
  
  await fs.mkdir(dirPath, { recursive: true });
  const filePath = path.join(dirPath, fileName);
  
  await fs.writeFile(filePath, pdfBuffer);
  return filePath;
};
