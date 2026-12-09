
function firstNonRepeatedChar(str) {
    // Store the frequency of each character
    let charCount = {};

    for (let char of str) {
        charCount[char] = (charCount[char] || 0) + 1;
    }

    // Find the first character that appears only once
    for (let char of str) {
        if (charCount[char] === 1) {
            return char;
        }
    }

    // Return null if no non-repeated character exists
    return null;
}

const input = prompt("Enter a string");
alert(firstNonRepeatedChar(input));
