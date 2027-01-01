class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let res = "";
        for (const s of strs){
            res += s.length + "#" + s;
        } 
        return res; 
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const res = []; 
        let i = 0; 

        while (i < str.length) {
            let j = i; 
            while (str[j] !== "#") j++;              // end of the length digits 
            const len = parseInt(str.slice(i, j));   // how many chars to read 
            res.push(str.slice(j + 1, j + 1 + len));  // the string itself 
            i = j + 1 + len;                            // jump to next length 
        }
        return res;                                              
    }
}
