class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums: number[], k: number): number[] {
        const deque = []
        const output = []
        for(let i=0; i<k; i++) {
            while (deque.length && deque[deque.length - 1][0] < nums[i]) {
                deque.pop()
            }
            deque.push([nums[i], i])    
        }
        output.push(deque[0][0])
        for(let i=k; i<nums.length; i++) {
            const index = deque[0][1]
            if(index<=i-k) {
                deque.shift()
            }
            while(deque.length && deque[deque.length-1][0]<nums[i]) {
                deque.pop()
            }
            deque.push([nums[i], i])
            output.push(deque[0][0])
        }
        return output
    }
}
