class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let set = {};
        let flag = false;
        nums.map((item)=>{
            if(set[item]){
flag = true
            } else{
                set[item] = true;
            };
        });
        return flag;
    }
}
