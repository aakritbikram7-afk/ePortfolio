/* ==========================================================
   script.js: my own JavaScript, used on EVERY page of my ePortfolio
   1. Copy buttons on every code box
   2. Back-to-top button
   3. Footer year that updates by itself
   ========================================================== */

// Wait until the HTML has loaded, then run my code
document.addEventListener("DOMContentLoaded", function () {

  // ---------- 1. Copy buttons on every code box ----------
  // Find every <pre> (code box) on the page
  const codeBoxes = document.querySelectorAll("pre");

  codeBoxes.forEach(function (pre) {
    // make a new button with JavaScript
    const button = document.createElement("button");
    button.textContent = "Copy";
    button.className = "btn btn-sm btn-light copy-btn";

    // the button sits in the top-right corner of the code box
    pre.style.position = "relative";
    button.style.cssText = "position:absolute; top:8px; right:8px;";
    pre.appendChild(button);

    button.addEventListener("click", function () {
      // copy only the code, not the word "Copy"
      const code = pre.querySelector("code") ? pre.querySelector("code").innerText : pre.innerText;
      copyText(code);
      button.textContent = "Copied!";
      // after 1.5 seconds, change the text back
      setTimeout(function () {
        button.textContent = "Copy";
      }, 1500);
    });
  });

  // copy text to the clipboard (with an older method as a backup)
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      // if the browser says no, use the backup method instead
      navigator.clipboard.writeText(text).catch(function () {
        oldCopy(text);
      });
    } else {
      oldCopy(text);
    }
  }

  // backup: put the text in a hidden box, select it and copy it
  function oldCopy(text) {
    const box = document.createElement("textarea");
    box.value = text;
    document.body.appendChild(box);
    box.select();
    document.execCommand("copy");
    box.remove();
  }

  // ---------- 2. Back-to-top button ----------
  const topBtn = document.createElement("button");
  topBtn.textContent = "↑";
  topBtn.title = "Back to top";
  topBtn.className = "btn btn-dark rounded-circle shadow";
  topBtn.style.cssText = "position:fixed; bottom:25px; right:25px; width:48px; height:48px; display:none; z-index:1000;";
  document.body.appendChild(topBtn);

  // show the button only after scrolling down 300 pixels
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      topBtn.style.display = "block";
    } else {
      topBtn.style.display = "none";
    }
  });

  // scroll smoothly back to the top when clicked
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------- 3. Footer year ----------
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
