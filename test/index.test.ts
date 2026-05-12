import { describe, it, expect } from 'vitest';
import {
  chunk,
  chunkWithOptions,
  chunkInto,
  chunkApprox,
  chunkMinSize,
  chunkMaxSize,
  chunkExact,
  chunkAndProcess,
  chunkIterator,
  chunkOverlapping,
  chunkBalanced,
  chunkFirst,
  chunkLast,
  flattenChunks,
  chunkBy,
  getChunkSize,
  getChunkCount,
  validateChunkOptions,
  ChunkProcessor,
  LazyChunkIterator,
  getChunkIndex,
  getChunk,
  chunkWithProgress,
  chunkAsync,
  chunkAndCollect,
} from '../src/index';

describe('@chaisser/chunk-array', () => {
  describe('chunk', () => {
    it('splits array into chunks', () => {
      const result = chunk([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      expect(result).toEqual([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
    });

    it('handles array with remainder', () => {
      const result = chunk([1, 2, 3, 4, 5], 2);
      expect(result).toEqual([[1, 2], [3, 4], [5]]);
    });

    it('handles empty array', () => {
      expect(chunk([], 3)).toEqual([]);
    });
  });

  describe('chunkWithOptions', () => {
    it('splits with default options', () => {
      const result = chunkWithOptions([1, 2, 3, 4, 5], { size: 2 });
      expect(result).toEqual([[1, 2], [3, 4], [5]]);
    });

    it('preserves tail', () => {
      const result = chunkWithOptions([1, 2, 3, 4, 5], { size: 2, preserveTail: true });
      expect(result.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('chunkInto', () => {
    it('splits into specified number of chunks', () => {
      const result = chunkInto([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3);
      expect(result).toHaveLength(3);
    });

    it('handles array that divides evenly', () => {
      const result = chunkInto([1, 2, 3], 3);
      expect(result).toEqual([[1], [2], [3]]);
    });
  });

  describe('chunkApprox', () => {
    it('splits into approximately N chunks', () => {
      const result = chunkApprox([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 3);
      expect(result.length).toBeGreaterThanOrEqual(3);
    });

    it('handles zero target', () => {
      expect(chunkApprox([1, 2, 3], 0)).toEqual([]);
    });
  });

  describe('chunkMinSize', () => {
    it('chunks with min size', () => {
      const result = chunkMinSize([1, 2, 3, 4, 5], 3);
      expect(result).toEqual([[1, 2, 3], [4, 5]]);
    });

    it('handles array smaller than min size', () => {
      expect(chunkMinSize([1, 2], 5)).toEqual([[1, 2]]);
    });
  });

  describe('chunkMaxSize', () => {
    it('ensures maximum chunk size', () => {
      const result = chunkMaxSize([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      expect(result.every(c => c.length <= 3)).toBe(true);
    });
  });

  describe('chunkExact', () => {
    it('creates exact sized chunks with padding', () => {
      const result = chunkExact([1, 2, 3, 4, 5], 2, 0 as number);
      // Last partial chunk gets padded
      expect(result.length).toBeGreaterThanOrEqual(3);
    });

    it('handles even division', () => {
      const result = chunkExact([1, 2, 3, 4], 2, 0 as number);
      expect(result).toEqual([[1, 2], [3, 4]]);
    });
  });

  describe('chunkAndProcess', () => {
    it('processes each chunk', () => {
      const result = chunkAndProcess([1, 2, 3, 4, 5, 6], 2, c => c.length);
      expect(result).toEqual([2, 2, 2]);
    });
  });

  describe('chunkIterator', () => {
    it('returns chunks as iterator', () => {
      const chunks = [...chunkIterator([1, 2, 3, 4, 5, 6], 2)];
      expect(chunks).toEqual([[1, 2], [3, 4], [5, 6]]);
    });
  });

  describe('chunkOverlapping', () => {
    it('creates overlapping chunks', () => {
      const result = chunkOverlapping([1, 2, 3, 4, 5, 6], 3, 1);
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('chunkBalanced', () => {
    it('creates balanced chunks', () => {
      const result = chunkBalanced([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 3);
      expect(result).toHaveLength(3);
      // All elements accounted for
      expect(result.flat()).toHaveLength(11);
    });

    it('returns empty for zero chunks', () => {
      expect(chunkBalanced([1, 2, 3], 0)).toEqual([]);
    });
  });

  describe('chunkFirst', () => {
    it('returns first chunk', () => {
      expect(chunkFirst([1, 2, 3, 4, 5], 2)).toEqual([1, 2]);
    });

    it('returns null for empty array', () => {
      expect(chunkFirst([], 2)).toBeNull();
    });
  });

  describe('chunkLast', () => {
    it('returns last chunk', () => {
      const result = chunkLast([1, 2, 3, 4, 5], 2);
      expect(result).not.toBeNull();
      expect(result!.length).toBeGreaterThan(0);
    });

    it('returns null for empty array', () => {
      expect(chunkLast([], 2)).toBeNull();
    });
  });

  describe('flattenChunks', () => {
    it('flattens array of arrays', () => {
      expect(flattenChunks([[1, 2], [3, 4], [5, 6]])).toEqual([1, 2, 3, 4, 5, 6]);
    });
  });

  describe('chunkBy', () => {
    it('chunks by predicate', () => {
      const result = chunkBy([1, 2, 3, 4, 5], (_, i) => i % 2 === 1);
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('getChunkSize', () => {
    it('calculates chunk size', () => {
      expect(getChunkSize(10, 3)).toBe(4);
    });

    it('handles zero length', () => {
      expect(getChunkSize(0, 3)).toBe(0);
    });
  });

  describe('getChunkCount', () => {
    it('calculates chunk count', () => {
      expect(getChunkCount(10, 3)).toBe(4);
    });

    it('handles zero length', () => {
      expect(getChunkCount(0, 3)).toBe(0);
    });
  });

  describe('validateChunkOptions', () => {
    it('validates positive size', () => {
      expect(() => validateChunkOptions({ size: 3 })).not.toThrow();
    });

    it('rejects zero or negative size', () => {
      expect(() => validateChunkOptions({ size: 0 })).toThrow();
      expect(() => validateChunkOptions({ size: -1 })).toThrow();
    });
  });

  describe('ChunkProcessor', () => {
    it('processes chunks incrementally', () => {
      const processor = new ChunkProcessor<number>(2);
      processor.setChunks([[1, 2], [3, 4], [5, 6]]);

      expect(processor.nextChunk()).toEqual([1, 2]);
      expect(processor.nextChunk()).toEqual([3, 4]);
      expect(processor.hasMore()).toBe(true);
      expect(processor.nextChunk()).toEqual([5, 6]);
      expect(processor.hasMore()).toBe(false);
      expect(processor.nextChunk()).toBeNull();
    });

    it('processes remaining chunks', () => {
      const processor = new ChunkProcessor<number>(2);
      processor.setChunks([[1, 2], [3, 4]]);
      const results = processor.processRemaining(c => c.reduce((a, b) => a + b, 0));
      expect(results).toEqual([3, 7]);
    });

    it('resets processor', () => {
      const processor = new ChunkProcessor<number>(2);
      processor.setChunks([[1, 2]]);
      processor.reset();
      expect(processor.hasMore()).toBe(false);
      expect(processor.getChunks()).toEqual([]);
    });
  });

  describe('LazyChunkIterator', () => {
    it('iterates through chunks lazily', () => {
      const iterator = new LazyChunkIterator([1, 2, 3, 4, 5, 6], 2);
      expect(iterator.getTotalChunks()).toBe(3);
      expect(iterator.next()).toEqual([1, 2]);
      expect(iterator.next()).toEqual([3, 4]);
      expect(iterator.next()).toEqual([5, 6]);
      expect(iterator.next()).toBeNull();
    });

    it('resets iterator', () => {
      const iterator = new LazyChunkIterator([1, 2, 3], 2);
      iterator.next();
      iterator.reset();
      expect(iterator.hasNext()).toBe(true);
      expect(iterator.next()).toEqual([1, 2]);
    });

    it('tracks index and chunk number', () => {
      const iterator = new LazyChunkIterator([1, 2, 3, 4, 5, 6], 2);
      expect(iterator.getIndex()).toBe(0);
      expect(iterator.getCurrentChunkNumber()).toBe(1);
      iterator.next();
      expect(iterator.getIndex()).toBe(2);
      expect(iterator.getCurrentChunkNumber()).toBe(2);
    });
  });

  describe('getChunkIndex', () => {
    it('returns chunk index for element', () => {
      expect(getChunkIndex([1, 2, 3, 4, 5], 3, 2)).toBe(1);
    });

    it('returns -1 for missing element', () => {
      expect(getChunkIndex([1, 2, 3], 99, 2)).toBe(-1);
    });
  });

  describe('getChunk', () => {
    it('returns chunk for element', () => {
      expect(getChunk([1, 2, 3, 4, 5], 3, 2)).toEqual([3, 4]);
    });

    it('returns null for missing element', () => {
      expect(getChunk([1, 2, 3], 99, 2)).toBeNull();
    });
  });

  describe('chunkWithProgress', () => {
    it('tracks progress', () => {
      const { results, progressUpdates } = chunkWithProgress(
        [1, 2, 3, 4, 5, 6],
        2,
        (chunk) => chunk.length
      );
      expect(results).toEqual([2, 2, 2]);
      expect(progressUpdates).toEqual([33.33333333333333, 66.66666666666666, 100]);
    });
  });

  describe('chunkAsync', async () => {
    it('processes chunks asynchronously', async () => {
      const result = await chunkAsync([1, 2, 3, 4], 2, async (c) => c.reduce((a, b) => a + b, 0));
      expect(result).toEqual([3, 7]);
    });
  });

  describe('chunkAndCollect', () => {
    it('collects results', () => {
      const result = chunkAndCollect(
        [1, 2, 3, 4],
        2,
        (results, chunk) => results.push(chunk.reduce((a, b) => a + b, 0))
      );
      expect(result).toEqual([3, 7]);
    });
  });
});
