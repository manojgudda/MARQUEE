fetch("https://dummyjson.com/carts")
  .then((res) => {
    return res.json();
  })
  .then((data) => {
    console.log( data);
  })
  .catch((e) => {
    console.log( e.message);
  });