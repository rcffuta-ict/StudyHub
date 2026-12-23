import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

/**
 * Resolve Cloudinary credentials from environment variables without logging them.
 * Supports CLOUDINARY_URL or CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET.
 */
function getCloudinaryConfig() {
  const cloudinaryUrl = process.env.CLOUDINARY_URL;
  if (cloudinaryUrl) {
    const parsed = new URL(cloudinaryUrl);
    if (parsed.protocol !== 'cloudinary:' || !parsed.username || !parsed.password || !parsed.hostname) {
      throw new Error('Invalid CLOUDINARY_URL format.');
    }
    return {
      cloudName: parsed.hostname,
      apiKey: decodeURIComponent(parsed.username),
      apiSecret: decodeURIComponent(parsed.password),
    };
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      'Missing Cloudinary credentials. Set CLOUDINARY_URL or CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env.'
    );
  }

  return { cloudName, apiKey, apiSecret };
}

function isPdfResource(resource) {
  const format = (resource.format || '').toLowerCase();
  const publicId = (resource.public_id || '').toLowerCase();
  const url = (resource.secure_url || resource.url || '').toLowerCase();
  return format === 'pdf' || publicId.endsWith('.pdf') || url.endsWith('.pdf');
}

function extractFolder(resource) {
  if (resource.asset_folder) return resource.asset_folder;
  if (resource.folder) return resource.folder;
  const publicId = resource.public_id || '';
  const lastSlash = publicId.lastIndexOf('/');
  return lastSlash !== -1 ? publicId.slice(0, lastSlash) : '';
}

function extractName(resource) {
  if (resource.display_name) return resource.display_name;
  const publicId = resource.public_id || '';
  const lastSlash = publicId.lastIndexOf('/');
  return lastSlash !== -1 ? publicId.slice(lastSlash + 1) : publicId;
}

function escapeCsv(value) {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

async function listResourcesByType(config, resourceType) {
  const authHeader = `Basic ${Buffer.from(`${config.apiKey}:${config.apiSecret}`).toString('base64')}`;
  const pdfs = [];
  let nextCursor = null;

  do {
    const url = new URL(`https://api.cloudinary.com/v1_1/${config.cloudName}/resources/${resourceType}`);
    url.searchParams.set('max_results', '500');
    if (nextCursor) {
      url.searchParams.set('next_cursor', nextCursor);
    }

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: authHeader,
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Cloudinary API error (${resourceType}, HTTP ${response.status}): ${errorText}`);
    }

    const data = await response.json();
    const resources = Array.isArray(data.resources) ? data.resources : [];

    for (const resource of resources) {
      if (isPdfResource(resource)) {
        pdfs.push({
          name: extractName(resource),
          folder: extractFolder(resource),
          size: resource.bytes ?? 0,
          url: resource.secure_url || resource.url || '',
          resourceType,
        });
      }
    }

    nextCursor = data.next_cursor || null;
  } while (nextCursor);

  return pdfs;
}

async function main() {
  const config = getCloudinaryConfig();

  const [imagePdfs, rawPdfs] = await Promise.all([
    listResourcesByType(config, 'image'),
    listResourcesByType(config, 'raw'),
  ]);

  const allPdfs = [...imagePdfs, ...rawPdfs];

  const header = ['name', 'folder', 'size', 'url', 'resource_type'].join(',');
  const rows = allPdfs.map((item) =>
    [
      escapeCsv(item.name),
      escapeCsv(item.folder),
      escapeCsv(item.size),
      escapeCsv(item.url),
      escapeCsv(item.resourceType),
    ].join(',')
  );

  const csvContent = [header, ...rows].join('\n') + '\n';
  const outputPath = resolve(process.cwd(), 'pdf-list.csv');
  await writeFile(outputPath, csvContent, 'utf8');

  console.log(`Found ${allPdfs.length} PDFs (image: ${imagePdfs.length}, raw: ${rawPdfs.length}).`);
  console.log(`Saved to ${outputPath}`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
