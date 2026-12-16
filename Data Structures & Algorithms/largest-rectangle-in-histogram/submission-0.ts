class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights: number[]): number {
        let stack = []
        let maxArea = 0;
        for(let i=0; i<heights.length; i++) {
            let start = i;
            if(stack.length>0) {
                while(stack.length>0 && stack.at(-1)[1]>=heights[i]) {
                    const [idx, h] = stack.pop()
                    maxArea = Math.max(maxArea, h*(i-idx))
                    start = idx;
                }
            }
            stack.push([start, heights[i]])
        }
        
        for(let i=0; i<stack.length; i++) {
            maxArea = Math.max(maxArea, stack[i][1]*(heights.length-stack[i][0]))
        }
        return maxArea
    }
}
