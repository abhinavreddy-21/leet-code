function moveZeroes(nums) 
{
    let nonZeroNumbers = nums.filter(num => num !== 0);
    let zeroCount = nums.length - nonZeroNumbers.length;

    while (zeroCount > 0)
    {
        nonZeroNumbers.push(0);
        zeroCount--;
    }
    return nonZeroNumbers;
}
console.log(moveZeroes([0, 1, 0, 3, 12]));