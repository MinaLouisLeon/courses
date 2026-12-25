// Counts primes below `limit` with the Sieve of Eratosthenes. Slow on purpose for big limits.
function countPrimes(limit) {
  const sieve = new Uint8Array(limit);
  let count = 0;
  for (let i = 2; i < limit; i++) {
    if (sieve[i] === 0) {
      count++;
      for (let j = i * i; j < limit; j += i) sieve[j] = 1;
    }
  }
  return count;
}
