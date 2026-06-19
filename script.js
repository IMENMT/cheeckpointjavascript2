// 1. Reverse a String
function reverseString(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

console.log(reverseString("hello")); // olleh


// 2. Count Characters
function countCharacters(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        count++;
    }

    return count;
}

console.log(countCharacters("hello")); // 5


// 3. Capitalize Words
function capitalizeWords(sentence) {
    let result = "";
    let capitalizeNext = true;

    for (let i = 0; i < sentence.length; i++) {
        let char = sentence[i];

        if (capitalizeNext && char !== " ") {
            result += char.toUpperCase();
            capitalizeNext = false;
        } else {
            result += char;
        }

        if (char === " ") {
            capitalizeNext = true;
        }
    }

    return result;
}

console.log(capitalizeWords("hello world")); // Hello World


// 4. Find Maximum
function findMax(arr) {
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

console.log(findMax([3, 7, 2, 9, 5])); // 9


// 5. Find Minimum
function findMin(arr) {
    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return min;
}

console.log(findMin([3, 7, 2, 9, 5])); // 2


// 6. Sum of Array
function sumArray(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}

console.log(sumArray([1, 2, 3, 4, 5])); // 15


// 7. Filter Array (example: keep numbers > 3)
function filterArray(arr) {
    let filtered = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 3) {
            filtered[filtered.length] = arr[i];
        }
    }

    return filtered;
}

console.log(filterArray([1, 2, 3, 4, 5])); // [4, 5]


// 8. Factorial
function factorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

console.log(factorial(5)); // 120


// 9. Prime Number Check
function isPrime(num) {
    if (num <= 1) {
        return false;
    }

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(7));  // true
console.log(isPrime(10)); // false


// 10. Fibonacci Sequence
function fibonacci(n) {
    let sequence = [];

    let first = 0;
    let second = 1;

    for (let i = 0; i < n; i++) {
        sequence[i] = first;

        let next = first + second;
        first = second;
        second = next;
    }

    return sequence;
}

console.log(fibonacci(10));
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]