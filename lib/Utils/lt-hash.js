/**
 * LT Hash — summation based hash algorithm
 * Maintains integrity over a series of mutations (add/remove)
 * Uses two 64-bit accumulators (mod 2^64)
 */
export class LTHashAntiTampering {
    subtractThenAdd(hash, subBuffs, addBuffs) {
        let h1 = hash.readBigUInt64LE(0);
        let h2 = hash.readBigUInt64LE(8);
        const MOD = 1n << 64n;
        for (const buf of subBuffs) {
            let s1 = 0n;
            let s2 = 0n;
            for (let i = 0; i < buf.length; i++) {
                const b = BigInt(buf[i]);
                s1 += b;
                s2 += s1;
            }
            h1 -= s1;
            h2 -= s2;
        }
        for (const buf of addBuffs) {
            for (let i = 0; i < buf.length; i++) {
                const b = BigInt(buf[i]);
                h1 += b;
                h2 += h1;
            }
        }
        h1 = ((h1 % MOD) + MOD) % MOD;
        h2 = ((h2 % MOD) + MOD) % MOD;
        const result = Buffer.alloc(16);
        result.writeBigUInt64LE(h1, 0);
        result.writeBigUInt64LE(h2, 8);
        return result;
    }
}
export const LT_HASH_ANTI_TAMPERING = new LTHashAntiTampering();
//# sourceMappingURL=lt-hash.js.map