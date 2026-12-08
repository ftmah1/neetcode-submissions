class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let res = ''
        for (let str of strs) {
            const len = str.length
            res = res + len + '#' + str
        }
        return res
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let i=0;
        let res = new Array<string>()
        while(i< str.length){
            let countStr = ''
            while(str[i] !== '#') {
                countStr = countStr+str[i]
                i++
            }
            const len = parseInt(countStr)
            let j=i+1
            let resString = ''
            while(j<i+1+len) {
                resString = resString + str[j]
                j++
            }
            res.push(resString)
            i=j 
        }
        return res
    }
}
