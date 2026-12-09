class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let anaMap = new Map();
        for (let i = 0 ; i < strs.length ; i++){
            const sortedKey = strs[i].split('').sort().join('');
            if(anaMap.has(sortedKey)){
              anaMap.get(sortedKey).push(strs[i]);
            }else{
               anaMap.set(sortedKey, [strs[i]]);
            }
        }
       return Array.from(anaMap.values());
        
    }
}
