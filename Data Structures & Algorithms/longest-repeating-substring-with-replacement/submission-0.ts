class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let charMap = new Map<string, number>()
        let maxCount = 0
        let l=0; let res =0;
        for(let r=0; r<s.length; r++) {
            charMap.set(s[r], (charMap.get(s[r])|| 0) +1)
            maxCount = Math.max(maxCount, charMap.get(s[r]))
            while(r-l+1>maxCount + k) {
                charMap.set(s[l], (charMap.get(s[l])|| 0) -1)
                l++;
            }
            res = Math.max(res, r-l+1)
        }
        return res
    }
}
