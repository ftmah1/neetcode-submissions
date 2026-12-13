class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length>s2.length) return false
        const s1Map = new Map<string, number>()
        const s1CharArr = new Array(26).fill(0)
        for(let i=0; i<s1.length; i++) {
            s1Map.set(s1[i], (s1Map.get[i] || 0) + 1)
            s1CharArr[s1[i].charCodeAt(0)-'a'.charCodeAt(0)]++
        }
        let l=0;
        for(let r=0; r<s2.length; r++) {
            const windowCharArr = new Array(26).fill(0)
            if(s1Map.has(s2[r])){
                l = r
                while(s1Map.has(s2[r]) && r-l+1<=s1.length) {
                    windowCharArr[s2[r].charCodeAt(0)- 'a'.charCodeAt(0)]++
                    r++
                }
                if(s1CharArr.join(',') === windowCharArr.join(',')) return true
            }
        }
        let r=s2.length-1;
        for(let l=s2.length-1; l>-1; l--) {
            const windowCharArr = new Array(26).fill(0)
            if(s1Map.has(s2[l])){
                r = l
                while(s1Map.has(s2[l]) && r-l+1<=s1.length) {
                    windowCharArr[s2[l].charCodeAt(0)- 'a'.charCodeAt(0)]++
                    l--
                }
                if(s1CharArr.join(',') === windowCharArr.join(',')) return true
            }
        }        
        return false
    }
}
