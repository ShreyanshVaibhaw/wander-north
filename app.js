/* Wander North — vanilla JS: mobile-nav toggle, testimonial slider, booking form validation */
(function () {
  "use strict";

  /* ---------- mobile nav toggle ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- testimonial slider ---------- */
  var slider = document.querySelector("[data-slider]");
  if (slider) {
    var slides = Array.prototype.slice.call(slider.querySelectorAll(".slide"));
    var dotWrap = slider.querySelector(".slider-dots");
    var idx = 0;
    var timer;

    function go(n) {
      slides[idx].classList.remove("active");
      if (dots[idx]) dots[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
      if (dots[idx]) dots[idx].classList.add("active");
    }

    var dots = [];
    if (dotWrap) {
      slides.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Show testimonial " + (i + 1));
        if (i === 0) b.classList.add("active");
        b.addEventListener("click", function () {
          go(i);
          restart();
        });
        dotWrap.appendChild(b);
        dots.push(b);
      });
    }

    function restart() {
      clearInterval(timer);
      timer = setInterval(function () { go(idx + 1); }, 6000);
    }
    if (slides.length) { slides[0].classList.add("active"); restart(); }
  }

  /* ---------- booking / contact form validation ---------- */
  var forms = document.querySelectorAll("[data-validate]");
  Array.prototype.forEach.call(forms, function (form) {
    var success = form.querySelector(".form-success");

    function validateField(field) {
      var input = field.querySelector("input, select, textarea");
      if (!input) return true;
      var val = (input.value || "").trim();
      var ok = true;
      if (input.hasAttribute("required") && !val) ok = false;
      if (ok && input.type === "email" && val) {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      }
      if (ok && input.type === "tel" && val) {
        ok = /[0-9]{6,}/.test(val.replace(/[^0-9]/g, ""));
      }
      field.classList.toggle("invalid", !ok);
      return ok;
    }

    Array.prototype.forEach.call(form.querySelectorAll(".field"), function (field) {
      var input = field.querySelector("input, select, textarea");
      if (input) {
        input.addEventListener("blur", function () { validateField(field); });
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      Array.prototype.forEach.call(form.querySelectorAll(".field"), function (field) {
        if (!validateField(field)) valid = false;
      });
      if (valid) {
        if (success) success.classList.add("show");
        form.reset();
      } else {
        var firstBad = form.querySelector(".field.invalid input, .field.invalid select, .field.invalid textarea");
        if (firstBad) firstBad.focus();
      }
    });
  });

  /* ---------- footer year ---------- */
  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
