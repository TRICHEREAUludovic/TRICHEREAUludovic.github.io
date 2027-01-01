// Rollback references for the inline scripts previously in index.html and 404.html:
// document.documentElement.classList.add("js");
// const siteBase = document.createElement("base");
// siteBase.href = ["localhost", "127.0.0.1"].includes(window.location.hostname) ? "./" : "/";
// document.head.append(siteBase);

document.documentElement.classList.add("js");

if (document.currentScript?.hasAttribute("data-root-base")) {
  const siteBase = document.createElement("base");
  siteBase.href = ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? "./"
    : "/";
  document.head.append(siteBase);
}
