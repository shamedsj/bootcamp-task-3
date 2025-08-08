
const body = document.getElementById("body");
let themeList = document.getElementById("theme-list");
const themeSelect = document.getElementById("theme-select");
const topCircle = document.getElementById("theme-selected-top-circle");
const leftCircle = document.getElementById("theme-selected-left-circle");
const rightCircle = document.getElementById("theme-selected-right-circle");

function switchFont(fontClass) {
  body.className = `${fontClass} text-2xl sm:text-xl md:text-3xl lg:text-4xl bg-inherit text-inherit border-inherit`;
}
// just for tailwin d color understanding
// because uses text and border just for circle of indication bg is needed
const colorBGSet = [
  "bg-white",
  "bg-gray-700",
  "bg-gray-200",
  "bg-gray-600",
  "bg-gray-900",
  "bg-indigo-900",
  "bg-blue-600",
  "bg-orange-600",
  "bg-blue-700",
  "bg-gray-800",
  "bg-indigo-600",
  "bg-lime-600",
  "bg-teal-600",
  "bg-amber-600",
  "bg-red-500",
  "bg-blue-400",
  "bg-red-700",
  "bg-blue-100",
  "bg-teal-500",
  "bg-indigo-800",
  "bg-gray-400",
  "bg-cyan-600",
  "bg-blue-200",
];

const themes = {
  light: {
    backgroundColor: "bg-slate-200",
    textColor: "text-slate-800",
    borderColor: "border-slate-500",
  },
  dark: {
    backgroundColor: "bg-slate-900",
    textColor: "text-slate-200",
    borderColor: "border-slate-500",
  },
  theme1: {
    backgroundColor: "bg-white",
    textColor: "text-blue-400",
    borderColor: "border-blue-600",
  },
  theme2: {
    backgroundColor: "bg-gray-700",
    textColor: "text-red-700",
    borderColor: "border-orange-600",
  },
  theme3: {
    backgroundColor: "bg-gray-200",
    textColor: "text-blue-100",
    borderColor: "border-blue-700",
  },
  theme4: {
    backgroundColor: "bg-white",
    textColor: "text-teal-500",
    borderColor: "border-gray-800",
  },
  theme5: {
    backgroundColor: "bg-white",
    textColor: "text-indigo-800",
    borderColor: "border-indigo-600",
  },
  theme6: {
    backgroundColor: "bg-gray-600",
    textColor: "text-gray-900",
    borderColor: "border-indigo-600",
  },
  theme7: {
    backgroundColor: "bg-white",
    textColor: "text-gray-400",
    borderColor: "border-lime-600",
  },
  theme8: {
    backgroundColor: "bg-gray-700",
    textColor: "text-gray-900",
    borderColor: "border-teal-600",
  },
  theme9: {
    backgroundColor: "bg-gray-900",
    textColor: "text-gray-700",
    borderColor: "border-amber-600",
  },
  theme10: {
    backgroundColor: "bg-indigo-900",
    textColor: "text-cyan-600",
    borderColor: "border-red-500",
  },
  theme11: {
    backgroundColor: "bg-white",
    textColor: "text-blue-200",
    borderColor: "border-blue-700",
  },
  theme12: {
    backgroundColor: "bg-gray-200",
    textColor: "text-gray-600",
    borderColor: "border-blue-600",
  },
};

function themeListGenaration() {
  for (let i = 1; i <= Object.keys(themes).length - 2; i++) {
    const theme = "theme" + i;
    const fragment = document.createDocumentFragment();

    const div1 = fragment.appendChild(document.createElement("div"));
    // div1.textContent = "H4";
    div1.id = `theme${i}-top-circle`;
    div1.className = `${themes[theme].backgroundColor} absolute left-1/2 top-0 -translate-x-1/2 w-5 h-5 rounded-full`;

    const div2 = fragment.appendChild(document.createElement("div"));
    // div2.textContent = "H5";
    div2.id = `theme${i}-left-circle`;
    div2.className = `${themes[theme].textColor.replace(
      "text-",
      "bg-",
    )} absolute left-0 bottom-0 w-5 h-5 rounded-full`;

    const div3 = fragment.appendChild(document.createElement("div"));
    // div3.textContent = "H6";
    div3.id = `theme${i}-right-circle`;
    div3.className = `${themes[theme].borderColor.replace(
      "border-",
      "bg-",
    )} absolute right-0 bottom-0 w-5 h-5 rounded-full`;

    const div0 = document.createElement("div");
    div0.className = "relative w-9 h-9";

    const btn = document.createElement("button");
    btn.id = `theme${i}`;

    div0.appendChild(fragment);

    btn.appendChild(div0);

    themeList.appendChild(btn);
  }
}

// these 3 theme are not in array and exist in the HTML code
const light = document
  .getElementById("theme-light")
  .addEventListener("click", () => {
    themeChange(themes.light, "light");
    closelist();
  });
const dark = document
  .getElementById("theme-dark")
  .addEventListener("click", () => {
    themeChange(themes.dark, "dark");
    closelist();
  });
const sys = document
  .getElementById("theme-sys")
  .addEventListener("click", () => {
    systemTheme();
    closelist();
  });

// Adding other theme buttons in listener list
function themeButtonListener() {
  for (let i = 1; i <= Object.keys(themes).length - 2; i++) {
    const themebutton = document
      .getElementById(`theme${i}`)
      .addEventListener("click", () => {
        themeChange(themes[`theme${i}`], `theme${i}`);
        closelist();
      });
  }
}
// the logo of selected theme
themeSelect.addEventListener("click", () => {
  if (themeList.classList.contains("hidden")) {
    themeList.classList.remove("hidden");
  } else {
    closelist();
  }
});

// closing the theme list
function closelist() {
  themeList.classList.add("hidden");
}

function themeChange(theme, themeName) {
  localStorage.setItem("theme", themeName);
  // assign theme to HTML
  const htmlTheme = document.getElementById("theme-container");
  htmlTheme.className = "";
  htmlTheme.classList.add(
    theme.backgroundColor,
    theme.textColor,
    theme.borderColor,
  );

  // assign theme color to icon list
  // selected theme
  const themeTopCircle = document.getElementById(themeName + "-top-circle");
  const themeLeftCircle = document.getElementById(themeName + "-left-circle");
  const themeRightCircle = document.getElementById(themeName + "-right-circle");
  // change the icon circle color
  if (themeName === "dark" || themeName === "light") {
    // change the icon color in light and dark modes
    topCircle.className =
      themes[themeName].backgroundColor +
      " absolute left-1/2 top-0 -translate-x-1/2 w-5 h-5 rounded-full";
    leftCircle.className =
      themes[themeName].textColor.replace("text-", "bg-") +
      " absolute left-0 bottom-0 w-5 h-5 rounded-full";
    rightCircle.className =
      themes[themeName].borderColor.replace("border-", "bg-") +
      " absolute right-0 bottom-0 w-5 h-5 rounded-full";
  } else {
    // change the icon color in colorful modes
    topCircle.className = themeTopCircle.className;
    leftCircle.className = themeLeftCircle.className;
    rightCircle.className = themeRightCircle.className;
  }
}

function systemTheme() {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    themeChange(themes.dark, "dark");
  } else {
    themeChange(themes.light, "light");
  }
}

function getLastTheme() {
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme === "") {
    systemTheme();
  } else {
    themeChange(themes[storedTheme], storedTheme);
  }
}

themeListGenaration();
themeButtonListener();
getLastTheme();
