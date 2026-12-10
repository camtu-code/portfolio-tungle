#!/usr/bin/env node
/**
 * Batch-compress images (PNG/JPG -> WebP <= 1440px via sips + cwebp) and upload
 * images & videos from a local folder directly to Cloudflare R2 (S3 SigV4).
 *
 * Usage:
 *   node --env-file=.env.local scripts/upload-r2.mjs [sourceDir]
 * Default sourceDir: ~/Desktop/portfolio-media
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ENDPOINT = (process.env.R2_ENDPOINT || '').replace(/\/$/, '');
const BUCKET = process.env.R2_BUCKET || 'portfolio-media';
const ACCESS_KEY = process.env.R2_ACCESS_KEY_ID || '';
const SECRET_KEY = process.env.R2_SECRET_ACCESS_KEY || '';
const PUBLIC_URL = (process.env.R2_PUBLIC_URL || 'https://media.sunstudy.app').replace(/\/$/, '');

if (!ENDPOINT || !ACCESS_KEY || !SECRET_KEY) {
  console.error('Missing R2_ENDPOINT, R2_ACCESS_KEY_ID, or R2_SECRET_ACCESS_KEY in .env.local');
  process.exit(1);
}

const sourceDir = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(os.homedir(), 'Desktop', 'portfolio-media');

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg']);
const PASS_EXTS = new Set(['.webp', '.mp4', '.webm', '.mov', '.gif']);

const MIME = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
};

function sha256Hex(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}
function hmac(key, data) {
  return crypto.createHmac('sha256', key).update(data).digest();
}

async function s3Request(method, keyPath, bodyBuf = Buffer.alloc(0), contentType = '') {
  const host = new URL(ENDPOINT).host;
  const encodedKey = keyPath
    .split('/')
    .map((s) => encodeURIComponent(s))
    .join('/');
  const canonicalUri = `/${BUCKET}${encodedKey ? '/' + encodedKey : ''}`;
  const url = `${ENDPOINT}${canonicalUri}`;

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const region = 'auto';
  const service = 's3';
  const payloadHash = sha256Hex(bodyBuf);

  const headers = {
    host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  };
  if (contentType) headers['content-type'] = contentType;
  if (method === 'PUT') headers['cache-control'] = 'public, max-age=31536000, immutable';

  const signedKeys = Object.keys(headers).sort();
  const canonicalHeaders = signedKeys.map((k) => `${k}:${headers[k]}\n`).join('');
  const signedHeaders = signedKeys.join(';');
  const canonicalRequest = [method, canonicalUri, '', canonicalHeaders, signedHeaders, payloadHash].join('\n');

  const scope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256Hex(canonicalRequest)].join('\n');

  const kDate = hmac(`AWS4${SECRET_KEY}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex');

  const reqHeaders = {
    ...headers,
    Authorization: `AWS4-HMAC-SHA256 Credential=${ACCESS_KEY}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
  };
  delete reqHeaders.host;

  const res = await fetch(url, {
    method,
    headers: reqHeaders,
    body: method === 'PUT' ? bodyBuf : undefined,
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`R2 ${method} ${canonicalUri} failed (${res.status}): ${errText.slice(0, 300)}`);
  }
  return res;
}

function walk(dir, base = dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walk(full, base));
    else results.push({ full, rel: path.relative(base, full).split(path.sep).join('/') });
  }
  return results;
}

function convertToWebp(srcPath, tmpDir) {
  const resized = path.join(tmpDir, `${crypto.randomUUID()}.png`);
  const outWebp = path.join(tmpDir, `${crypto.randomUUID()}.webp`);
  // Resize if wider than 1440px using macOS sips, then encode WebP via cwebp
  execFileSync('sips', ['-Z', '1440', '-s', 'format', 'png', srcPath, '--out', resized], { stdio: 'ignore' });
  execFileSync('cwebp', ['-q', '82', resized, '-o', outWebp], { stdio: 'ignore' });
  return fs.readFileSync(outWebp);
}

async function main() {
  if (process.argv.includes('--check')) {
    await s3Request('HEAD', '');
    console.log(`R2 connection OK -> bucket "${BUCKET}" (${PUBLIC_URL})`);
    return;
  }

  if (!fs.existsSync(sourceDir)) {
    console.error(`Source folder not found: ${sourceDir}`);
    process.exit(1);
  }

  const files = walk(sourceDir);
  if (files.length === 0) {
    console.log(`No files found in ${sourceDir}. Drop screenshots/videos into project subfolders and rerun.`);
    return;
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'r2-sync-'));
  const uploaded = [];
  try {
    for (const f of files) {
      const ext = path.extname(f.full).toLowerCase();
      if (!IMAGE_EXTS.has(ext) && !PASS_EXTS.has(ext)) {
        console.log(`Skipping unsupported file: ${f.rel}`);
        continue;
      }

      let body;
      let key = f.rel;
      let contentType;

      if (IMAGE_EXTS.has(ext)) {
        body = convertToWebp(f.full, tmpDir);
        key = f.rel.replace(/\.(png|jpe?g)$/i, '.webp');
        contentType = 'image/webp';
      } else {
        body = fs.readFileSync(f.full);
        contentType = MIME[ext] || 'application/octet-stream';
      }

      const kb = (body.length / 1024).toFixed(1);
      await s3Request('PUT', key, body, contentType);
      const publicUrl = `${PUBLIC_URL}/${key}`;
      uploaded.push({ key, kb, publicUrl });
      console.log(`Uploaded ${key} (${kb} KB) -> ${publicUrl}`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  console.log(`\nDone! Uploaded ${uploaded.length} file(s).`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
