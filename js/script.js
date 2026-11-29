// jQuery is a JavaScript library that makes common tasks shorter and easier.
$(document).ready(function () {
  // Mobile navigation: show or hide the menu when the button is clicked.
  $(".menu-toggle").on("click", function () {
    $(".navigation").toggleClass("open");
  });

  // Automatically display the current year in the footer.
  $("#year").text(new Date().getFullYear());

  // The resume page has a button to print or save the page as a PDF.
  $("#printResume").on("click", function () {
    window.print();
  });
});
