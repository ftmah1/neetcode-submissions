class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const rowMap = new Map<number, Set<string>>()
        const colMap = new Map<number, Set<string>>()
        for(let i=0; i<board.length; i++) {
            for(let j=0; j<board[i].length; j++) {
                if(board[i][j] === '.') continue
                if(colMap.has(j)) {
                    const colSet = colMap.get(j)
                    if(colSet.has(board[i][j])) return false
                    else colSet.add(board[i][j])
                } else {
                    colMap.set(j, new Set(board[i][j]))
                }
                if(rowMap.has(i)) {
                    const rowSet = rowMap.get(i)
                    if(rowSet.has(board[i][j])) return false
                    else rowSet.add(board[i][j])
                } else {
                    rowMap.set(i, new Set(board[i][j]))
                }                
            }
        }

        for(let i=0; i<board.length; i=i+3){
            for(let j=0; j<board[i].length; j=j+3) {
                const set = new Set<string>()
                for(let x=i; x<i+3; x++) {
                    for(let y=j; y<j+3; y++) {
                        if(board[x][y] === '.') continue
                        console.log(board[x][y])
                        if(set.has(board[x][y])) {
                            return false
                        }
                        set.add(board[x][y])
                    }
                }
            }
        }

        return true
    }
}
