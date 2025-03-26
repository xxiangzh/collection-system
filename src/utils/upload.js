import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

async function upload(file, presignedUrl) {
  const response = await fetch(presignedUrl, {
    method: 'PUT',
    body: file,
  });

  if (!response.ok) {
    let message = `status: ${response.status}`;
    try {
      const xmlString = await response.text();
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlString, 'text/xml');
      message = `reason: ${xmlDoc.querySelector('Message').textContent}`;
    } catch (error) {
      console.log(error);
    }
    throw new Error(`Upload failed for file, ${message}`);
  }

  console.log('File uploaded successfully');
}

export const ossUploadFile = async (file, params = {}) => {
  const { data: presignedUrl } = await request({
    url: `${service.file}//oss/generate/presignedUrl`,
    method: 'post',
    params: {
      bucketName: 'bz-core-all', // 每个项目需要自己的桶
      dir: 'default/',
      timestamp: Date.now(),
      fileName: file.name,
      ...params,
    },
  });
  await upload(file, presignedUrl);
  return presignedUrl.split('?')[0];
};
