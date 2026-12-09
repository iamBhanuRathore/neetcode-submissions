class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let set = new Map();
        for(let i = 0; i < nums.length ; i++){
            let val = target - nums[i];
            if(set.has(val)){
                return [set.get(val), i];
            }else{
                set.set(nums[i],i)
            }
        }
    }
}
