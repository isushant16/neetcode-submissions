class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let consecutiveCount = 0;
        let countOfOne = 0;
        for(let i = 0; i < nums.length; i++) {
            if(nums[i] === 1) {
                countOfOne = countOfOne + 1
            } else {
                 if(countOfOne > consecutiveCount) {
                    consecutiveCount = countOfOne
                 }
                countOfOne = 0;
            }
        }
        if(countOfOne > consecutiveCount) {
            consecutiveCount = countOfOne
        }
        return consecutiveCount
    }
}
