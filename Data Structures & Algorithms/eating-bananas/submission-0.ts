class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        const max = piles.reduce((m,x) => Math.max(m,x), -Infinity)
        let l=1, r = max, res=Infinity;
        console.log(max)
        while(l<=r) {
            const rate = l+ Math.ceil((r-l)/2)
            const hours = piles.reduce((acc, i)=> acc + Math.ceil(i/rate), 0)
            if(hours<=h) {
                res = Math.min(res, rate)
                r = rate - 1
            }
            if(hours>h) {
                l = rate +1
            }
        }
        return res
    }
}
