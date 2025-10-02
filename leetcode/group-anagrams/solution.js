var groupAnagrams = function (strs) {
  const hashMap = new Map();

  for (let i = 0; i < strs.length; i++) {
    const word = strs[i].split("").sort().join("");
    if (hashMap.has(word)) {
      hashMap.get(word).push(strs[i]);
    } else {
      hashMap.set(word, [strs[i]]);
    }
  }

  return Array.from(hashMap.values());
};

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

// So what we did here:
// i created hashmap
// and inside for loop i checked every item inside of given array
// as a word i set my word as splitted and sorted and joined, if we will have anagram words, when they
// splitted and sorted and joined together they will be the same
// then i checked, if this key has on our map or not
// if not we added this key as array,
// if exists we will push into that key array our anagram word.
// at the end i returned array from values of our hashMap
