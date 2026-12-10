class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let l= 0
        let r= 1
        let subtractBlock = new Array<number>()
        let area = 0;
        while(r<height.length && l<r) {
            if(height[l]> height[r]) {
                subtractBlock.push(height[r])
            } else {
                const minHeight = Math.min(height[l], height[r])
                area = area +(minHeight*(r-l-1)) - subtractBlock.reduce((acc,h)=> acc+h,0)
                l = r
                subtractBlock=[]
            }
            r++
        }
        // mirror: handle everything right of the tallest bar
        let rr = height.length-1; let ll = rr-1
        subtractBlock = []
        while(ll>=l){
            if(height[ll]<height[rr]) {
                subtractBlock.push(height[ll])
            } else {
                area = area+ height[rr]*(rr-ll-1) - subtractBlock.reduce((acc,h)=> acc+h,0)
                subtractBlock = []
                rr = ll
            }
            ll--
        }
        return area
    }
}
