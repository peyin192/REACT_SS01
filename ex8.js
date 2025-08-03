function insertArray(arr1, arr2, position) {
  if (position < 0 || position > arr1.length) {
    console.log("Vị trí không hợp lệ");
    return;
  }

  const result = [];

  for (let i = 0; i < position; i++) {
    result.push(arr1[i]);
  }

  for (let i = 0; i < arr2.length; i++) {
    result.push(arr2[i]);
  }

  for (let i = position; i < arr1.length; i++) {
    result.push(arr1[i]);
  }

  console.log(result);
}

insertArray([1, 2, 3, 7, 8], [4, 5, 6], 3);
insertArray(['a', 'b', 'e', 'f'], ['c', 'd'], 2);
insertArray([1, 2], [9, 9], 5);
