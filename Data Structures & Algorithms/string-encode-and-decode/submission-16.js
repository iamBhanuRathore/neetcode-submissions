class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        const encoded = strs.map(s=>`${s.length}#${s}`).join("");
        return encoded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    // 5#Hello5#World
    // 2#we3#say1#:3#yes10#!@#$%^&*()
    decode(str) {
        let strs = [];
        let i = 0;
        while (i < str.length){
            const hashIdx = str.indexOf("#", i);
            const val = parseInt(str.slice(i,hashIdx),10);
            const currSlice = str.slice(hashIdx + 1, hashIdx + val+1);
            strs.push(currSlice);
            i += val + 1 + val.toString().length;
            // i += val + 2;
        };
        return strs;
    }
}
