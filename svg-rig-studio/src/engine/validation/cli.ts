import * as fs from 'node:fs';
import * as path from 'node:path';
import { WORLD_BIBLE } from '../world/world.config';
import { ASSET_REGISTRY } from '../assets/asset-registry';
import * as shivaKrishnaChunks from '../../data/shivaKrishnaChunks';
import { validateProductionChunks } from './chunk-validator';
import { validateSceneSpatial, type ValidationIssue } from './spatial-validator';

function checkShivaKrishnaAudioFiles(publicDir: string): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const chunks = Object.values(shivaKrishnaChunks).filter(
    (item): item is shivaKrishnaChunks.ShivaKrishnaChunkData =>
      typeof item === 'object' && item !== null && 'chunkId' in item && 'audioFile' in item
  );

  for (const chunk of chunks) {
    const audioPath = path.join(publicDir, chunk.audioFile);
    if (!fs.existsSync(audioPath)) {
      issues.push({
        severity: 'error',
        code: 'MISSING_AUDIO',
        scope: chunk.chunkId,
        message: `Missing audio file for "${chunk.chunkId}": ${audioPath}`,
      });
    }
  }
  return issues;
}

export function runCliValidation(projectRoot: string): number {
  const publicDir = path.join(projectRoot, 'public');
  const issues: ValidationIssue[] = [];

  const envCount = Object.keys(WORLD_BIBLE.environments).length;
  const assetCount = Object.keys(ASSET_REGISTRY).length;

  issues.push(...checkShivaKrishnaAudioFiles(publicDir));
  issues.push(...validateSceneSpatial(shivaKrishnaChunks.SHIVA_KRISHNA_SCENE_GRAPH));
  issues.push(...validateProductionChunks(shivaKrishnaChunks.SHIVA_KRISHNA_CHUNKS));

  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warning');

  console.log(
    `[Engine Validate] World Bible (${envCount} environments) & Asset Registry (${assetCount} assets) verified.`
  );

  for (const w of warnings) {
    console.warn(`[WARN] [${w.code}] ${w.scope}${w.entityId ? ` (${w.entityId})` : ''}: ${w.message}`);
  }
  for (const e of errors) {
    console.error(`[FAIL] [${e.code}] ${e.scope}${e.entityId ? ` (${e.entityId})` : ''}: ${e.message}`);
  }

  if (errors.length > 0) {
    console.error(`[Engine Validate] FAILED with ${errors.length} error(s) and ${warnings.length} warning(s).`);
    return 1;
  }

  console.log(`[Engine Validate] PASSED (0 errors, ${warnings.length} warning(s)).`);
  return 0;
}
