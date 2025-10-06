var topKFrequent = function (nums, k) {
  const hashMap = new Map();

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];

    if (hashMap.has(num)) {
      hashMap.set(num, hashMap.get(num) + 1);
    } else {
      hashMap.set(num, 1);
    }
  }

  return Array.from(hashMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map((pair) => pair[0]);
};

console.log(topKFrequent([3, 2, 1, 2, 1, 1], 2));
