const myPromise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve('Success! Fetching data...');
  } else {
    reject('There was an internal error. Please, try again.');
  }
});

myPromise
  .then((message) => {
    console.log(message);
  } )
  .catch((error) => {
    console.error(error);

  });   
