function randomPromise() {
  return new Promise((resolve, reject) => {
    const chance = Math.random(0, 1);
    setTimeout(() => {
      if (chance < 0.1) {
        resolve("Success! Fetching data...");
      } else {
        reject(new Error("There was an error fetching data. Please try again."));
      }
    }, 1000);
  });
}

async function runPromise() {
  try {
    const result = await fetch('https://jsonplaceholder.typicode.com/posts/1').then((res) => res.json())    ;
    console.log("Result:", result);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

runPromise();

