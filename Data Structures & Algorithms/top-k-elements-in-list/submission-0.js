class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const count = new Map(); 
        for (const n of nums) count.set(n, (count.get(n) || 0) + 1); 

        return [...count.entries()]
        .sort((a, b) => b[1] - a[1]) //comparator needed: sort by count, high to low. 
        .slice(0, k)
        .map(entry => entry[0]); 
    }
}
