const content = document.querySelector('#counter');

const incrementFun = () => {
  let value = parseInt(content.innerText);
  value = value + 1;
  content.innerText = value;
}

const decrementFun = () => {
  let value = parseInt(content.innerText);
  value = value - 1;
  content.innerText = value;
}