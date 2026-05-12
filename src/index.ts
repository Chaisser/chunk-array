export type ChunkOptions = {
  size?: number;
  preserveTail?: boolean;
}

/**
 * Split array into chunks
 */
export function chunk<T>(array: T[], size: number): T[][] {
  const result: T[][] = [];

  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }

  return result;
}

/**
 * Split array into chunks with options
 */
export function chunkWithOptions<T>(array: T[], options: ChunkOptions): T[][] {
  const {
    size = 1,
    preserveTail = false
  } = options;

  const result: T[][] = [];

  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }

  if (preserveTail && result.length > 0) {
    const lastChunk = result[result.length - 1];
    const tail = array.slice((result.length - 1) * size);
    if (tail.length > 0) {
      result[result.length - 1] = [...lastChunk, ...tail];
    }
  }

  return result;
}

/**
 * Split array into chunks of N elements
 */
export function chunkInto<T>(array: T[], chunkCount: number): T[][] {
  const size = Math.ceil(array.length / chunkCount);
  return chunk(array, size);
}

/**
 * Split array into chunks of approximately N elements
 */
export function chunkApprox<T>(array: T[], targetChunkCount: number): T[][] {
  if (targetChunkCount <= 0) return [];

  const totalChunks = Math.floor(array.length / targetChunkCount);
  const remainder = array.length % targetChunkCount;
  const chunkSize = Math.ceil(array.length / targetChunkCount);

  const result: T[][] = [];

  for (let i = 0; i < totalChunks; i++) {
    result.push(array.slice(i * chunkSize, (i + 1) * chunkSize));
  }

  if (remainder > 0) {
    const startIndex = totalChunks * chunkSize;
    result.push(array.slice(startIndex));
  }

  return result;
}

/**
 * Split array into chunks and process each chunk
 */
export function chunkAndProcess<T, R>(
  array: T[],
  chunkSize: number,
  processor: (chunk: T[]) => R
): R[] {
  const chunks = chunk(array, chunkSize);
  return chunks.map(processor);
}

/**
 * Get all chunks as an iterator
 */
export function* chunkIterator<T>(array: T[], size: number): Generator<T[]> {
  for (let i = 0; i < array.length; i += size) {
    yield array.slice(i, i + size);
  }
}

/**
 * Split array into overlapping chunks
 */
export function chunkOverlapping<T>(array: T[], size: number, overlap: number): T[][] {
  const result: T[][] = [];

  for (let i = 0; i < array.length; i++) {
    const start = Math.max(0, i - overlap);
    const end = Math.min(array.length, i + size - overlap);
    result.push(array.slice(start, end));
  }

  return result;
}

/**
 * Split array into chunks of minimum size
 */
export function chunkMinSize<T>(array: T[], minSize: number): T[][] {
  return chunk(array, Math.min(minSize, array.length));
}

/**
 * Split array into chunks of maximum size
 */
export function chunkMaxSize<T>(array: T[], maxSize: number): T[][] {
  const size = Math.min(maxSize, array.length);
  return chunk(array, size);
}

/**
 * Split array into chunks of exact size (pad if needed)
 */
export function chunkExact<T>(array: T[], size: number, filler: T): T[][] {
  const result: T[][] = [];

  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }

  // Handle remaining elements
  const remaining = array.length % size;
  if (remaining > 0) {
    const lastChunk = array.slice(array.length - remaining);
    const padded = [...lastChunk, ...Array(size - remaining).fill(filler)];
    result.push(padded as T[]);
  }

  return result;
}

/**
 * Split array into balanced chunks
 */
export function chunkBalanced<T>(array: T[], chunkCount: number): T[][] {
  if (chunkCount <= 0) return [];

  const avgSize = array.length / chunkCount;
  const chunks: T[][] = [];

  for (let i = 0; i < chunkCount; i++) {
    const start = Math.floor(i * avgSize);
    const end = i === chunkCount - 1 ? array.length : Math.floor((i + 1) * avgSize);
    chunks.push(array.slice(start, end));
  }

  return chunks;
}

/**
 * Get the size of a chunk
 */
export function getChunkSize(arrayLength: number, chunkCount: number): number {
  return Math.ceil(arrayLength / chunkCount);
}

/**
 * Get the number of chunks
 */
export function getChunkCount(arrayLength: number, chunkSize: number): number {
  return Math.ceil(arrayLength / chunkSize);
}

/**
 * Validate chunk options
 */
export function validateChunkOptions(options: ChunkOptions): void | never {
  if (options.size !== undefined && options.size <= 0) {
    throw new Error('Chunk size must be greater than 0');
  }

  if (options.size !== undefined && options.size > Number.MAX_SAFE_INTEGER) {
    throw new Error('Chunk size is too large');
  }
}

/**
 * Create a chunk processing pipeline
 */
export class ChunkProcessor<T> {
  private chunks: T[][] = [];

  constructor(chunkSize: number) {
    this.chunks = chunk([], chunkSize);
  }

  /**
   * Set chunks to process
   */
  setChunks(chunks: T[][]): void {
    this.chunks = chunks;
  }

  /**
   * Get current chunks
   */
  getChunks(): T[][] {
    return this.chunks;
  }

  /**
   * Process next chunk
   */
  nextChunk(): T[] | null {
    return this.chunks.shift() || null;
  }

  /**
   * Check if more chunks available
   */
  hasMore(): boolean {
    return this.chunks.length > 0;
  }

  /**
   * Process all remaining chunks
   */
  processRemaining<R>(processor: (chunk: T[]) => R): R[] {
    return this.chunks.map(processor);
  }

  /**
   * Reset processor
   */
  reset(): void {
    this.chunks = [];
  }
}

/**
 * Split array into chunks and return first chunk
 */
export function chunkFirst<T>(array: T[], size: number): T[] | null {
  if (array.length === 0) return null;
  return array.slice(0, size);
}

/**
 * Split array into chunks and return last chunk
 */
export function chunkLast<T>(array: T[], size: number): T[] | null {
  if (array.length === 0) return null;
  const lastChunkStart = Math.floor((array.length - 1) / size) * size;
  return array.slice(lastChunkStart);
}

/**
 * Flatten a chunked array
 */
export function flattenChunks<T>(chunks: T[][]): T[] {
  return chunks.flat();
}

/**
 * Chunk an array with a custom predicate
 */
export function chunkBy<T>(array: T[], predicate: (item: T, index: number) => boolean): T[][] {
  const result: T[][] = [];
  let currentChunk: T[] = [];

  array.forEach((item, index) => {
    if (predicate(item, index)) {
      result.push(currentChunk);
      currentChunk = [];
    } else {
      currentChunk.push(item);
    }
  });

  if (currentChunk.length > 0) {
    result.push(currentChunk);
  }

  return result;
}

/**
 * Get chunk index for an element
 */
export function getChunkIndex<T>(array: T[], element: T, chunkSize: number): number {
  const index = array.indexOf(element);
  if (index === -1) return -1;
  return Math.floor(index / chunkSize);
}

/**
 * Get chunk for an element
 */
export function getChunk<T>(array: T[], element: T, chunkSize: number): T[] | null {
  const index = array.indexOf(element);
  if (index === -1) return null;
  const chunkIndex = Math.floor(index / chunkSize);
  const start = chunkIndex * chunkSize;
  const end = Math.min(start + chunkSize, array.length);
  return array.slice(start, end);
}

/**
 * Chunk and process with progress
 */
export function chunkWithProgress<T, R>(
  array: T[],
  chunkSize: number,
  processor: (chunk: T[], progress: number) => R
): { results: R[]; progressUpdates: number[] } {
  const chunks = chunk(array, chunkSize);
  const total = chunks.length;
  const results: R[] = [];
  const progressUpdates: number[] = [];

  chunks.forEach((chunk, index) => {
    const result = processor(chunk, index + 1);
    results.push(result);
    progressUpdates.push(index + 1);
  });

  return {
    results,
    progressUpdates: progressUpdates.map(p => (p / total) * 100)
  };
}

/**
 * Create a lazy chunk iterator
 */
export class LazyChunkIterator<T> {
  private array: T[];
  private index = 0;
  private chunkSize: number;

  constructor(array: T[], chunkSize: number) {
    this.array = array;
    this.chunkSize = chunkSize;
    this.index = 0;
  }

  /**
   * Get next chunk
   */
  next(): T[] | null {
    if (this.index >= this.array.length) return null;

    const start = this.index;
    const end = Math.min(start + this.chunkSize, this.array.length);
    this.index = end;

    return this.array.slice(start, end);
  }

  /**
   * Reset iterator
   */
  reset(): void {
    this.index = 0;
  }

  /**
   * Check if more chunks available
   */
  hasNext(): boolean {
    return this.index < this.array.length;
  }

  /**
   * Get current chunk index
   */
  getIndex(): number {
    return this.index;
  }

  /**
   * Get total chunk count
   */
  getTotalChunks(): number {
    return Math.ceil(this.array.length / this.chunkSize);
  }

  /**
   * Get current chunk number
   */
  getCurrentChunkNumber(): number {
    return Math.floor(this.index / this.chunkSize) + 1;
  }
}

/**
 * Split array into chunks with async processing
 */
export async function chunkAsync<T, R>(
  array: T[],
  chunkSize: number,
  processor: (chunk: T[]) => Promise<R>
): Promise<R[]> {
  const chunks = chunk(array, chunkSize);
  const results: R[] = [];

  for (const chunk of chunks) {
    const result = await processor(chunk);
    results.push(result);
  }

  return results;
}

/**
 * Chunk and collect results
 */
export function chunkAndCollect<T, R>(
  array: T[],
  chunkSize: number,
  collector: (results: R[], chunk: T[]) => void
): R[] {
  const chunks = chunk(array, chunkSize);
  const results: R[] = [];

  chunks.forEach(chunk => collector(results, chunk));

  return results;
}
