class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        //rows 
        for(let r = 0; r < 9; r++) {
            const seen = new Set(); 
            for(let c = 0; c < 9; c++) {
                const v = board[r][c]; 
                if(v === ".") continue; 
                if (seen.has(v)) return false; 
                seen.add(v); 
            }
        } 

        //columns 
        for(let c = 0; c < 9; c++) {
            const seen = new Set(); 
            for (let r = 0; r < 9; r++) {
                const v = board[r][c]; 
                if(v === '.') continue; 
                if(seen.has(v)) return false; 
                seen.add(v); 
            }
        } 

        //boxes 
        for(let box = 0; box < 9; box++) {
            const seen = new Set(); 
            for(let i = 0; i < 3; i++) {
                for(let j = 0; j < 3; j++) {
                    const r = Math.floor(box / 3) * 3  + i; 
                    const c = (box % 3) * 3 + j; 
                    const v = board[r][c]; 
                    if (v === ".")continue; 
                    if (seen.has(v)) return false; 
                    seen.add(v); 
                }
            }
        } 
        return true; 
    }
}
