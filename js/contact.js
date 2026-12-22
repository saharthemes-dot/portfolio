// فرم تماس در نسخه گیت‌هاب سرور ندارد؛ پیام را در برنامه ایمیل کاربر آماده می‌کند.
(function () {
  var form = document.getElementById("saharContactForm");
  if (!form) return;
  var msg = document.getElementById("saharFormMessage");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(form);
    var body = "نام: " + (f.get("name") || "") + "\nایمیل: " + (f.get("email") || "") +
      (f.get("project_type") ? "\nنوع پروژه: " + f.get("project_type") : "") +
      "\n\n" + (f.get("message") || "");
    location.href = "mailto:saharshajarian24@gmail.com?subject=" +
      encodeURIComponent("درخواست همکاری از طریق سایت") + "&body=" + encodeURIComponent(body);
    if (msg) { msg.textContent = "برنامه ایمیل شما در حال باز شدن است…"; msg.style.color = "#f47bd4"; }
  });
})();
