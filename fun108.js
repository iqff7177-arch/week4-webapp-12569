const createCounter = () => { 
    let count = 0; // Private variable to hold the count
    return {
        increment: () => ++count, // Return the count After incrementing
        decrement: () => --count // Return the count After decrementing
    }
}

const counter = createCounter(1); // this will create a new counter 
console.log(`Counter: ${counter.increment()}`); // Output: 3
console.log(`Counter: ${counter.increment()}`); // Output:2
console.log(`Counter: ${counter.decrement()}`); // Output: 3