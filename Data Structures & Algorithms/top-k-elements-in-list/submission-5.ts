class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const freq: number[][] = Array.from({ length: nums.length + 1 }, () => [])
        const freqMap = new Map<number, number>()
        let res = []
        for(let num of nums) {
            freqMap.set(num, (freqMap.get(num) || 0) + 1)
        }
        for(let [k,v] of freqMap.entries()) {
            freq[v] = [...freq[v], k]
        }
        for(let i=freq.length-1; i>-1; i--) {
            if(freq[i].length>0) {
                let l = freq[i].length
                while(l>0 && k>0) {
                    res.push(freq[i][l-1])
                    l--;
                    k--;
                }
            }
        }
        return res
    }
}
