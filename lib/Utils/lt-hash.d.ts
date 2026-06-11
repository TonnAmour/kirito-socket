/**
 * LT Hash — summation based hash algorithm
 * Maintains integrity over a series of mutations (add/remove)
 * Uses two 64-bit accumulators (mod 2^64)
 */
export declare class LTHashAntiTampering {
    subtractThenAdd(hash: Buffer, subBuffs: Uint8Array[], addBuffs: Uint8Array[]): Buffer;
}
export declare const LT_HASH_ANTI_TAMPERING: LTHashAntiTampering;
//# sourceMappingURL=lt-hash.d.ts.map