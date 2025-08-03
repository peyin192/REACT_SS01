function sumArrays() {
  const result = [];

  for (let i = 0; i < arguments.length; i++) {
    const arr = arguments[i];
    let sum = 0;

    for (let j = 0; j < arr.length; j++) {
      sum += arr[j];
    }

    result.push(sum);
  }

  return result;
}

console.log(sumArrays([1, 2], [6, 7, 8], [12, 8]));
