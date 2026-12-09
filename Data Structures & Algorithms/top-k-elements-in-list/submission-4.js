class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();
        for (const val of nums) {
            map.set(val, (map.get(val) || 0) + 1);
        }

        return Array.from(map.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, k)
            .map(([val]) => val);
    }
}