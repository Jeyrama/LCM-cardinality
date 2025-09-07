/*
A pair of numbers has a unique LCM but a single number can be the LCM of more than one possible pairs. 
For example 12 is the LCM of (1, 12), (2, 12), (3,4) etc. For a given positive integer N, 
the number of different integer pairs with LCM is equal to N can be called the LCM cardinality of that number N. 
In this challenge your job is to find out the LCM cardinality of a number.
*/


// Solution

function lcmCardinality(n) {
  let r = 1;
  for (let d = 2; d * d <= n; d++) {
    let k = 0;
    for (; n % d === 0; n /= d, k++);
    r *= 2 * k + 1;
  }
  return (n > 1 ? 3 * r : r) + 1 >> 1;
}

// or

function lcmCardinality(n) {
  let div = divisors(n);
  let res = 0;
  for (let i = div.length-1; i >= 0; i--) {
    for (let j = 0; j <= i; j++) {
      if (lcm(div[j], div[i]) == n) {
        res++;
      }
    }
  }
  return res;
}

function divisors(n) {
  let res = [];
  for (let i = 1; i <= Math.sqrt(n); i++) {
    if (n % i == 0) {
      if (n/i == i) {
        res.push(i);
      } else {
        res.push(i, n/i);
      }
    }
  }
  return res;
}

function gcd(a,b) {
  return b == 0 ? a : gcd(b, a % b)
}

function lcm(a,b) {
  return +(a * b / (gcd(a,b))).toFixed(6);
}