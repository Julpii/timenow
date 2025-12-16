updateClock();
setInterval(updateClock, 1000);

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  hours = formatNumber(hours);
  minutes = formatNumber(minutes);
  seconds = formatNumber(seconds);

  const clockStr = `${hours}:${minutes}:${seconds}`;

  document.querySelector("#clock-thing")
    .innerHTML = clockStr;
}

function formatNumber(number) {
  return number < 10 ? `0${number}` : number;
}
