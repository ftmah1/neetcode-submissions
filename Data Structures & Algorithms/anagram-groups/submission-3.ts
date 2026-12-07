class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, string[]>()
        for(let str of strs) {
            const arr = new Array(26).fill(0)
            for(let i of str) {
                arr[i.charCodeAt(0)-'a'.charCodeAt(0)]++
            }
            const key = arr.join(',')
            map.set(key, (map.get(key) ? [...map.get(key), str] : [str])) 
        }
        return [...map.values()]
    }
}
