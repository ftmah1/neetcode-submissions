class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        if(t.length>s.length) return ""
        const tCharMap = new Map<string, number>()
        const sCharMap = new Map<string, number>()
        let minLength = 100001;
        let res = "";
        for(let i=0; i<t.length; i++) {
            tCharMap.set(t[i],(tCharMap.get(t[i]) || 0) + 1)
            sCharMap.set(s[i],(sCharMap.get(s[i]) || 0) + 1)
    
        }
        let l =0, r=t.length-1;
        while(r<s.length && l<=r) {
            while(this.sameCharCount(tCharMap, sCharMap)){
                sCharMap.set(s[l], sCharMap.get(s[l])-1)
                l++
                if(minLength>(r-l+2)) {
                res = s.slice(l-1, r+1)
                minLength = r-l+2
              }
            }
            r++;
            sCharMap.set(s[r], (sCharMap.get(s[r]) || 0) + 1)
        }
        return res
    }

    sameCharCount(tCharMap: Map<string, number>, sCharMap: Map<string, number>): boolean {
        for(let [k,v] of tCharMap.entries()) {
            const count = sCharMap.get(k)
            if ((count ?? 0) < v) return false
        }
        return true
    }
}
