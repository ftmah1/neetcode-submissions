class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let min = nums[0]
        let l=0, r=nums.length-1
        while(l<=r) {
            if(nums[l]<=nums[r]) return Math.min(min, nums[l])

            const mid = l+ Math.ceil(r-l/2)
            min = Math.min(nums[mid], min)
            if(nums[mid]> nums[r]) l = mid +1
            else r = mid -1
        }
        return min
    }
}
