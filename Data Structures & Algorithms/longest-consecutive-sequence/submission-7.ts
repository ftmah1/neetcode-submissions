class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const set = new Set(nums)
        let longest = 0;
        for(let num of nums) {
            if(!set.has(num-1)) {
                let i = 0;
                while(set.has(num+i)) {
                    i++;
                }
                if(i>longest) longest = i;
            }
        }
        return longest
    }
}
