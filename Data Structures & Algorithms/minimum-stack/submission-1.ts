class MinStack {
    #stack
    #min
    constructor() {
        this.#stack = []
        this.#min = []
    }


    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.#stack.push(val)
        if(this.#min.length <1) {
            this.#min.push(val)
        } else {
            if(this.#min.at(-1)>=val) {
                this.#min.push(val)
            }
        } 
    }

    /**
     * @return {void}
     */
    pop(): void {
        if(this.#stack.length>0) {
            const val = this.#stack.pop()
            if(this.#min.at(-1) === val) {
                this.#min.pop()
            }
        }

    }

    /**
     * @return {number}
     */
    top(): number {
        return this.#stack.at(-1)
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.#min.at(-1)
    }
}
