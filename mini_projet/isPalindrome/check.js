export const isPalindrome = (word) => {
    const str1 = word.trim().toLowerCase();
    const str2 = word.trim()
                    .split("")
                    .reverse()
                    .join("")
                    .toLowerCase();
    return str1 == str2;
}