class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const pref = new Array(nums.length)
        const suf = new Array(nums.length)
        const res = new Array(nums.length)
        pref[0] = 1;
        pref[1] = nums[0]
        suf[nums.length-1] = 1;
        suf[nums.length-2] = nums[nums.length-1]

        for(let i=2; i<nums.length; i++) {
            pref[i] = pref[i-1] * nums[i-1]
        }

        for(let i=nums.length-3; i>-1; i--) {
            suf[i] = suf[i+1]*nums[i+1]
        }

        for(let i=0; i<res.length; i++) {
            res[i] = pref[i] * suf[i]
        }

        return res
    }
}
