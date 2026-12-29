(function () {
  var el = document.querySelector(".signal");
  if (!el) return;

  var bars = el.querySelectorAll(".bar");
  var pingUrl = "https://speed.cloudflare.com/__down?bytes=0";
  var running = false;

  function setBars(count) {
    for (var i = 0; i < bars.length; i++) {
      if (i < count) bars[i].classList.add("on");
      else bars[i].classList.remove("on");
    }
  }

  function ping() {
    var controller = new AbortController();
    var timer = setTimeout(function () {
      controller.abort();
    }, 5000);
    var start = performance.now();

    return fetch(pingUrl + "&r=" + Math.random(), {
      cache: "no-store",
      credentials: "omit",
      signal: controller.signal
    }).then(function (res) {
      return res.arrayBuffer().then(function () {
        clearTimeout(timer);
        if (!res.ok) throw new Error("bad status");
        return performance.now() - start;
      });
    }).catch(function (err) {
      clearTimeout(timer);
      throw err;
    });
  }

  function median(values) {
    var sorted = values.slice().sort(function (a, b) {
      return a - b;
    });
    return sorted[Math.floor(sorted.length / 2)];
  }

  function barsFor(ms) {
    if (ms < 100) return 4;
    if (ms < 200) return 3;
    if (ms < 400) return 2;
    return 1;
  }

  function run() {
    if (running) return;
    running = true;
    setBars(0);

    if (!navigator.onLine) {
      running = false;
      return;
    }

    ping()
      .catch(function () {})
      .then(function () {
        var samples = [];

        function next(left) {
          if (left === 0) return Promise.resolve();
          return ping()
            .then(function (ms) {
              samples.push(ms);
            })
            .catch(function () {})
            .then(function () {
              return next(left - 1);
            });
        }

        return next(3).then(function () {
          if (!samples.length) setBars(0);
          else setBars(barsFor(median(samples)));
        });
      })
      .then(function () {
        running = false;
      });
  }

  el.addEventListener("click", run);
  run();
})();
