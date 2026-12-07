import type { ChunkStateContract, EntitySnapshot } from './continuity.schema';

export interface ContinuityIssue {
  chunkId: string;
  prevChunkId: string;
  entityId: string;
  field: 'environmentId' | 'x' | 'y' | 'scale' | 'facing' | 'pose' | 'timeline' | 'missing_entity';
  expected: string | number;
  actual: string | number;
  message: string;
}

export interface ContinuityTolerance {
  positionPx: number;
  scale: number;
}

const DEFAULT_TOLERANCE: ContinuityTolerance = {
  positionPx: 2,
  scale: 0.02,
};

/**
 * Generates the next chunk's initialState directly from the previous chunk's finalState
 * so positions, facing, and poses are inherited automatically without manual guesswork.
 */
export function buildInitialStateFromFinal(
  prevFinalState: Record<string, EntitySnapshot>
): Record<string, EntitySnapshot> {
  const nextInitial: Record<string, EntitySnapshot> = {};
  for (const [id, snap] of Object.entries(prevFinalState)) {
    nextInitial[id] = { ...snap };
  }
  return nextInitial;
}

/**
 * Validates frame continuity and entity state handoff across a sequence of chunks.
 */
export function checkChunkSequenceContinuity(
  chunks: ChunkStateContract[],
  tolerance: ContinuityTolerance = DEFAULT_TOLERANCE
): ContinuityIssue[] {
  const issues: ContinuityIssue[] = [];
  if (chunks.length < 2) return issues;

  const sorted = [...chunks].sort((a, b) => a.sequenceIndex - b.sequenceIndex);

  for (let i = 1; i < sorted.length; i++) {
    const prev = sorted[i - 1];
    const curr = sorted[i];

    if (curr.startFrame !== prev.endFrame) {
      issues.push({
        chunkId: curr.chunkId,
        prevChunkId: prev.chunkId,
        entityId: '*',
        field: 'timeline',
        expected: prev.endFrame,
        actual: curr.startFrame,
        message: `Timeline gap/overlap: "${curr.chunkId}" starts at frame ${curr.startFrame}, expected ${prev.endFrame} (end of "${prev.chunkId}").`,
      });
    }

    if (curr.transitionFromPrev === 'cut') {
      continue;
    }

    if (curr.environmentId !== prev.environmentId) {
      issues.push({
        chunkId: curr.chunkId,
        prevChunkId: prev.chunkId,
        entityId: '*',
        field: 'environmentId',
        expected: prev.environmentId,
        actual: curr.environmentId,
        message: `Environment changed from "${prev.environmentId}" to "${curr.environmentId}" on continuous transition without transitionFromPrev: "cut".`,
      });
    }

    for (const [entityId, currSnap] of Object.entries(curr.initialState)) {
      const prevSnap = prev.finalState[entityId];
      if (!prevSnap) {
        issues.push({
          chunkId: curr.chunkId,
          prevChunkId: prev.chunkId,
          entityId,
          field: 'missing_entity',
          expected: 'present in previous finalState',
          actual: 'missing',
          message: `Entity "${entityId}" appears in "${curr.chunkId}" initialState but was absent from "${prev.chunkId}" finalState.`,
        });
        continue;
      }

      if (Math.abs(currSnap.x - prevSnap.x) > tolerance.positionPx) {
        issues.push({
          chunkId: curr.chunkId,
          prevChunkId: prev.chunkId,
          entityId,
          field: 'x',
          expected: prevSnap.x,
          actual: currSnap.x,
          message: `Entity "${entityId}" X continuity mismatch in "${curr.chunkId}": expected ${prevSnap.x}, got ${currSnap.x}.`,
        });
      }

      if (Math.abs(currSnap.y - prevSnap.y) > tolerance.positionPx) {
        issues.push({
          chunkId: curr.chunkId,
          prevChunkId: prev.chunkId,
          entityId,
          field: 'y',
          expected: prevSnap.y,
          actual: currSnap.y,
          message: `Entity "${entityId}" Y continuity mismatch in "${curr.chunkId}": expected ${prevSnap.y}, got ${currSnap.y}.`,
        });
      }

      if (Math.abs(currSnap.scale - prevSnap.scale) > tolerance.scale) {
        issues.push({
          chunkId: curr.chunkId,
          prevChunkId: prev.chunkId,
          entityId,
          field: 'scale',
          expected: prevSnap.scale,
          actual: currSnap.scale,
          message: `Entity "${entityId}" scale continuity mismatch in "${curr.chunkId}": expected ${prevSnap.scale}, got ${currSnap.scale}.`,
        });
      }

      if (currSnap.facing !== prevSnap.facing) {
        issues.push({
          chunkId: curr.chunkId,
          prevChunkId: prev.chunkId,
          entityId,
          field: 'facing',
          expected: prevSnap.facing,
          actual: currSnap.facing,
          message: `Entity "${entityId}" facing flip in "${curr.chunkId}": expected "${prevSnap.facing}", got "${currSnap.facing}".`,
        });
      }

      if (currSnap.pose !== prevSnap.pose) {
        issues.push({
          chunkId: curr.chunkId,
          prevChunkId: prev.chunkId,
          entityId,
          field: 'pose',
          expected: prevSnap.pose,
          actual: currSnap.pose,
          message: `Entity "${entityId}" pose mismatch in "${curr.chunkId}": expected "${prevSnap.pose}", got "${currSnap.pose}".`,
        });
      }
    }
  }

  return issues;
}
