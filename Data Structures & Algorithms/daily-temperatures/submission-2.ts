class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        let stack: number[][] = []
        let result: number[] = new Array(temperatures.length).fill(0) 
        for(let i=0; i<temperatures.length; i++) {
            for(let j=stack.length-1; j>-1; j--) {
                if(temperatures[i]>stack[j][0]) {
                    const idx = stack.pop()[1]
                    const days = i-idx
                    result[idx] = days
                }else break
            }
            stack.push([temperatures[i],i])
        }
        return result
    }
}
