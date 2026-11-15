const searchWrap = document.getElementById("searchWrap");
const searchInput = document.getElementById("searchInput");
const suggestList = document.getElementById("suggestList");
const clearBtn = document.getElementById("clearBtn");
const selectionStatus = document.getElementById("selectionStatus");

const frameworks = ["React", "Vue.js", "Angular", "Svelte", "Next.js"];
let visibleItems = [...frameworks];
let activeIndex = -1;

function setListOpen(open) {
  suggestList.classList.toggle("is-visible", open);
  searchInput.setAttribute("aria-expanded", String(open));
}

function renderSuggestions(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  visibleItems = frameworks.filter(item => item.toLowerCase().includes(normalizedQuery));
  activeIndex = -1;
  suggestList.replaceChildren();

  if (visibleItems.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No results found";
    empty.setAttribute("aria-disabled", "true");
    suggestList.append(empty);
    return;
  }

  visibleItems.forEach((item, index) => {
    const option = document.createElement("li");
    option.textContent = item;
    option.dataset.value = item;
    option.id = `suggestion-${index}`;
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "false");
    option.addEventListener("mousedown", event => event.preventDefault());
    option.addEventListener("click", () => selectItem(item));
    suggestList.append(option);
  });
}

function highlightActive() {
  const options = [...suggestList.querySelectorAll('[role="option"]')];
  options.forEach((option, index) => {
    const active = index === activeIndex;
    option.classList.toggle("active", active);
    option.setAttribute("aria-selected", String(active));
  });
  if (activeIndex >= 0 && options[activeIndex]) {
    searchInput.setAttribute("aria-activedescendant", options[activeIndex].id);
    options[activeIndex].scrollIntoView({ block: "nearest" });
  } else {
    searchInput.removeAttribute("aria-activedescendant");
  }
}

function selectItem(value) {
  searchInput.value = value;
  selectionStatus.textContent = `${value} selected`;
  clearBtn.hidden = false;
  setListOpen(false);
  searchInput.focus();
}

function clearSearch() {
  searchInput.value = "";
  selectionStatus.textContent = "";
  clearBtn.hidden = true;
  renderSuggestions("");
  setListOpen(true);
  searchInput.focus();
}

searchInput.addEventListener("input", () => {
  clearBtn.hidden = searchInput.value.length === 0;
  selectionStatus.textContent = "";
  renderSuggestions(searchInput.value);
  setListOpen(true);
});

searchInput.addEventListener("focus", () => {
  renderSuggestions(searchInput.value);
  setListOpen(true);
});

searchInput.addEventListener("keydown", event => {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    if (!suggestList.classList.contains("is-visible")) setListOpen(true);
    if (visibleItems.length) activeIndex = (activeIndex + 1) % visibleItems.length;
    highlightActive();
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    if (visibleItems.length) activeIndex = activeIndex <= 0 ? visibleItems.length - 1 : activeIndex - 1;
    highlightActive();
  } else if (event.key === "Enter" && activeIndex >= 0) {
    event.preventDefault();
    selectItem(visibleItems[activeIndex]);
  } else if (event.key === "Escape") {
    setListOpen(false);
    searchInput.removeAttribute("aria-activedescendant");
  }
});

clearBtn.addEventListener("click", clearSearch);

document.addEventListener("mousedown", event => {
  if (!searchWrap.contains(event.target)) setListOpen(false);
});

// Match the open suggestion list shown in the first frame of the recording.
renderSuggestions("");
setListOpen(true);
