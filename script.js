/* Bhaskar C H — Resume & Bio-data website
   JavaScript + jQuery interactions */
$(document).ready(function () {

  /* 1. Highlight the current page in the navigation */
  var page = window.location.pathname.split("/").pop() || "index.html";
  $("nav a").each(function () {
    if ($(this).attr("href") === page) $(this).addClass("active");
  });

  /* 2. Mobile menu toggle */
  $("#menuBtn").on("click", function () {
    $("nav ul").toggleClass("open");
  });

  /* 3. Dark / light theme toggle (remembered in localStorage) */
  if (localStorage.getItem("theme") === "dark") $("body").addClass("dark");
  $("#themeBtn").on("click", function () {
    $("body").toggleClass("dark");
    localStorage.setItem("theme", $("body").hasClass("dark") ? "dark" : "light");
    $(this).text($("body").hasClass("dark") ? "☀️ Light" : "🌙 Dark");
  });
  $("#themeBtn").text($("body").hasClass("dark") ? "☀️ Light" : "🌙 Dark");

  /* 4. Animate skill bars when they scroll into view */
  function animateSkills() {
    $(".bar i").each(function () {
      var top = $(this).offset().top;
      if ($(window).scrollTop() + $(window).height() > top) {
        $(this).css("width", $(this).data("level") + "%");
      }
    });
  }
  $(window).on("scroll", animateSkills);
  animateSkills();

  /* 5. Fade-in cards on scroll */
  $(".card, .item").css({ opacity: 0, transform: "translateY(16px)" });
  function reveal() {
    $(".card, .item").each(function () {
      if ($(window).scrollTop() + $(window).height() > $(this).offset().top + 40) {
        $(this).animate({ opacity: 1 }, 500).css("transform", "none");
      }
    });
  }
  $(window).on("scroll", reveal);
  reveal();

  /* 6. Back-to-top button */
  $(window).on("scroll", function () {
    $("#topBtn").toggle($(window).scrollTop() > 300);
  });
  $("#topBtn").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });

  /* 7. Print / save resume as PDF */
  $("#printBtn").on("click", function () { window.print(); });

  /* 8. Contact form validation */
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var name = $("#cname").val().trim();
    var email = $("#cemail").val().trim();
    var text = $("#cmsg").val().trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    var $msg = $("#formMsg").removeClass("ok err");
    if (!name || !email || !text) {
      $msg.addClass("err").text("Please fill in all the fields.");
    } else if (!emailOk) {
      $msg.addClass("err").text("Please enter a valid email address.");
    } else {
      $msg.addClass("ok").text("Thank you, " + name + "! Your message has been noted. I will reply to " + email + " soon.");
      this.reset();
    }
  });

  /* 9. Footer year */
  $("#year").text(new Date().getFullYear());
});
