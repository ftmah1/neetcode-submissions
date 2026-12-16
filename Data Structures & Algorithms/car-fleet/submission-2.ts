class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const sortedPos = [...position].sort((a,b)=> b-a)
        const stack = []
        const time = new Map()
        for(let i=0; i<position.length; i++) {
            time.set(position[i], (target-position[i])/speed[i])
        }

        stack.push([sortedPos[0], time.get(sortedPos[0])])

        let l=0;

        while(l<sortedPos.length) {
            l++;
            if(time.get(sortedPos[l])>stack.at(-1)[1]) {
                stack.push([sortedPos[l], time.get(sortedPos[l])])
            }
        }

        return stack.length
    }
}
