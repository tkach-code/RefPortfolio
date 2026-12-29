(function () {
  var el = document.querySelector(".clock");
  if (!el) return;

  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function tick() {
    var now = new Date();
    var stamp =
      months[now.getMonth()] +
      " " +
      pad(now.getDate()) +
      ", " +
      now.getFullYear() +
      " " +
      pad(now.getHours()) +
      ":" +
      pad(now.getMinutes());
    el.textContent = stamp;
    el.setAttribute("datetime", now.toISOString());
  }

  tick();
  setInterval(tick, 300);
})();
