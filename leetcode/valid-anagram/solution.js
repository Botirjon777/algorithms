var isAnagram = function (s, t) {
  if (s.length !== t.length) {
    return false;
  }
  return s.split("").sort().join("") == t.split("").sort().join("");
};

console.log(isAnagram("anagram", "nagaram"));
console.log(isAnagram("cat", "car"));
console.log(isAnagram("cat", "ca"));

// split we use for splitting string, if we will give "" emtpty string it will split by letters
// if we will give " " with white space it will split by white space
// sort built in function that will sort the given array
// join we will make one word(string) again after sorting
// then we are comparing, if they are the same it will be anagram, if not then it will not
