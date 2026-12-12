class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        if(s.length<2) return s.length
        const charSet = new Set<string>()
        let r = 1
        let l= 0
        let maxLength = 0;
        charSet.add(s[l])
        while(r<s.length && l<r) {
            if(s[r-1] === s[r]) {
                while(l<r) {
                    charSet.delete(s[l])
                    l++
                }
            }
            if(charSet.has(s[r])){
               while(s[l]!== s[r] && l<r) {
                charSet.delete(s[l])
                l++;
               }
               charSet.delete(s[l])
               l++;
            }
            charSet.add(s[r])
            maxLength = Math.max(maxLength, r-l+1)
            r++
        }
        return maxLength
    }
}
