class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        if(s.length<2) return false;
        const stack = []
        for(let i=0; i<s.length; i++) {
            if(s[i]==='[' || s[i] ==='(' || s[i]==='{') {
                stack.push(s[i])
            }
            if(s[i] === ']') {
                if(stack.at(-1) === '[') stack.pop()
                 else stack.push(s[i])
            }
            if(s[i] === ')') {
                if(stack.at(-1) === '(') stack.pop()
                 else stack.push(s[i])
            }
            if(s[i] === '}') {
                if(stack.at(-1) === '{') stack.pop()
                 else stack.push(s[i])
            }                        
        }
        return stack.length === 0
    }
}
