(function () {
  var pages = {
    "1": "index.html",
    "2": "about.html",
    "3": "contact.html"
  };

  document.addEventListener("keydown", function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    var target = event.target;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
      return;
    }

    var page = pages[event.key];
    if (!page) return;

    event.preventDefault();
    if (!window.location.pathname.endsWith("/" + page) && !window.location.pathname.endsWith(page)) {
      window.location.href = page;
    }
  });
})();
