class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr) {
        for(let i = 0; i<arr.length; i++){
            if(i !== arr.length-1) {
            let j = i+1
            let maxVal = 0;
            while(j < arr.length) {
                if(maxVal < arr[j]) {
                    maxVal = arr[j]
                }
                j++;
            }
            arr[i] = maxVal
            }else {
                arr[i] = -1
            }
        }
        return arr
    }
}
