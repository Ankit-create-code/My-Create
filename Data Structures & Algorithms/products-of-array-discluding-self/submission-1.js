class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
   
//   productExceptSelf(nums) {                 //Brute Force Aproach. 
//     const res = [];
//     for (let i = 0; i < nums.length; i++) {
//         let prod = 1;
//         for (let j = 0; j < nums.length; j++) {
//             if (j !== i) prod *= nums[j];
//         }
//         res.push(prod);
//     }
//     return res;
// } 



productExceptSelf(nums) {
    const n = nums.length; 
    const res = new Array(n).fill(1); 

    //Pass 1: res[i] = product of everything left of i 
    let prefix = 1; 
    for (let i = 0; i < n; i++) {
        res[i] = prefix; 
        prefix *= nums[i]; 
    } 

    //pass 2: multiply by product of everything right of i 
    let suffix = 1; 
    for (let i = n - 1; i >= 0; i--) {
        res[i] *= suffix; 
        suffix *= nums[i]; 
    } 
    return res; 
}

}
