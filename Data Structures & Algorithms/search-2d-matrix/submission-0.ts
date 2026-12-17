class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let lRow = 0
        let rRow = matrix.length-1
        while(lRow<=rRow) {
            const midRow = lRow + Math.ceil((rRow-lRow)/2)
            let l =0, r=matrix[midRow].length-1
            while(l<=r) {
                const mid = l + Math.ceil((r-l)/2)
                if(matrix[midRow][mid]===target) return true
                if(matrix[midRow][mid]>target) r = mid -1
                if(matrix[midRow][mid]<target) l = mid +1
            }
            if(matrix[midRow][0]>target) rRow = midRow -1
            if(matrix[midRow][0]<target) lRow = midRow +1
        }
        return false
    }
}
