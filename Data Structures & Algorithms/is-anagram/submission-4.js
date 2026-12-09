class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let counts = {};
        if (s.length != t.length)return false;
        for (let i =0; i < s.length;i++){
            const charS = s[i];
            const charT = t[i];
            counts[charS] = (counts[charS]||0) + 1;
            counts[charT] = (counts[charT]||0) - 1;
        };
        for (const count in counts) {
            if(counts[count]!= 0) return false;
        }
        return true;
    }
}
