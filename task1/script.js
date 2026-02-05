const myPromise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve('Операція виконана успішно!');
  } else {
    reject('Сталася помилка!');
  }
});

myPromise
  .then((message) => {
    console.log(message);
  } )
  .catch((error) => {
    console.error(error);
  });   