class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    // twoSum(nums, target) {
    //     for(let i = 0; i < nums.length; i++) {
    //         for(let j = i + 1; j < nums.length; j++) {
    //             if(nums[i] + nums[j] === target) return [i, j]; 
    //         }
    //     } 
    //     return []; 
    // } 

    twoSum(nums, target){
        const seen = new Map(); // values -> index 

        for(let i = 0; i < nums.length; i++) {
            const need = target - nums[i]; 
            if(seen.has(need)) 
            return [seen.get(need), i]; 
            seen.set(nums[i], i); 
        } 
        return []; 
    }
}
