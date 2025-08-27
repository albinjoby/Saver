let myLinks = [];
const inputEl = document.getElementById("input-el");
const saveAllBtn = document.getElementById("save-all-btn");

saveAllBtn.addEventListener("click", () => {
  chrome.tabs.query({ currentWindow: true }, (tabs) => {
    tabs.forEach((tab) => {
      if (tab.url && !myLinks.includes(tab.url)) {
        myLinks.push(tab.url);
      }
    });
    localStorage.setItem("myLinks", JSON.stringify(myLinks));
    render(myLinks);
  });
});
const ulEl = document.getElementById("ul-el");
const deleteBtn = document.getElementById("delete-btn");
const linksFromLocalStorage = JSON.parse(localStorage.getItem("myLinks"));

const tabBtn = document.getElementById("tab-btn");

window.addEventListener("DOMContentLoaded", () => {
  inputEl.focus();
});

if (linksFromLocalStorage) {
  myLinks = linksFromLocalStorage;
  render(myLinks);
}

tabBtn.addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tab) => {
    myLinks.push(tab[0].url);
    localStorage.setItem("myLinks", JSON.stringify(myLinks));
    render(myLinks);
  });
});

function render(links) {
  let listItems = "";
  for (let i = 0; i < links.length; i++) {
    listItems += `
            <li>
            <a target='_blank' href='${links[i]}'>
            ${links[i]}
            </a>
            </li>
        `;
  }
  ulEl.innerHTML = listItems;
}

deleteBtn.addEventListener("click", () => {
  localStorage.clear();
  myLinks = [];
  render(myLinks);
});

inputEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    let url = inputEl.value.trim();
    if (url && !/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }
    myLinks.push(url);
    inputEl.value = "";
    localStorage.setItem("myLinks", JSON.stringify(myLinks));
    render(myLinks);
  }
});
