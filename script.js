document.getElementById("year").textContent = new Date().getFullYear();

// Profile Theme & Template Switchers
const themeSelect = document.getElementById("theme-select");
const templateSelect = document.getElementById("template-select");
const validThemes = ["workbench", "swiss", "terminal", "blueprint"];
const validTemplates = ["bento", "scroll", "split", "compact"];

function applyTheme(theme) {
  const chosen = validThemes.includes(theme) ? theme : "workbench";
  document.documentElement.setAttribute("data-theme", chosen);
  themeSelect.value = chosen;
  localStorage.setItem("jn-profile-theme", chosen);
}

function applyTemplate(template) {
  const chosen = validTemplates.includes(template) ? template : "bento";
  document.documentElement.setAttribute("data-template", chosen);
  templateSelect.value = chosen;
  localStorage.setItem("jn-profile-template", chosen);
}

applyTheme(localStorage.getItem("jn-profile-theme") || "workbench");
applyTemplate(localStorage.getItem("jn-profile-template") || "bento");

themeSelect.addEventListener("change", (e) => {
  applyTheme(e.target.value);
});

templateSelect.addEventListener("change", (e) => {
  applyTemplate(e.target.value);
});

const viewTabs = document.querySelectorAll(".view-tab");
const viewPanels = document.querySelectorAll(".view-panel");

function switchView(viewName) {
  viewTabs.forEach((tab) => {
    const active = tab.getAttribute("data-view") === viewName;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  viewPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === `view-${viewName}`);
  });

  const currentTemplate = document.documentElement.getAttribute("data-template");
  if (currentTemplate && currentTemplate !== "bento") {
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

viewTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    switchView(tab.getAttribute("data-view"));
  });
});

document.querySelectorAll("[data-jump]").forEach((el) => {
  el.addEventListener("click", () => {
    switchView(el.getAttribute("data-jump"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// Tech stack filter
const stackBtns = document.querySelectorAll("[data-stack-filter]");
const stackBoxes = document.querySelectorAll(".stack-box");

stackBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    stackBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.getAttribute("data-stack-filter");
    stackBoxes.forEach((box) => {
      const type = box.getAttribute("data-stack-type");
      box.classList.toggle("hidden", filter !== "all" && type !== filter);
    });
  });
});

// Interactive mini terminal
const miniForm = document.getElementById("mini-form");
const miniInput = document.getElementById("mini-input");
const miniOutput = document.getElementById("mini-output");

const commands = {
  help: "Available: help, whoami, projects, stack, theme <workbench|swiss|terminal|blueprint>, contact, clear",
  whoami: "Jayantha Nayak — ETL/Data Eng (Snowflake, Azure, Databricks) + K8s Security & Systems Builder",
  projects: "1) k8s_security_assessment  2) tulu-model  3) ecommerce_microservices",
  stack: "Beyond Resume: Kubernetes, FastAPI, Redis, PostgreSQL, TypeScript, React Native, Terraform, x86 Assembly, NMT, OCR",
  contact: "Email: jayanthanayak28@gmail.com | Phone: +91-9483412141 | GH: @Jayantha1028",
};

miniForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const cmd = miniInput.value.trim().toLowerCase();
  if (!cmd) return;

  if (cmd === "clear") {
    miniOutput.innerHTML = "";
    miniInput.value = "";
    return;
  }

  let outputText = commands[cmd];
  if (cmd.startsWith("theme ")) {
    const requested = cmd.replace("theme ", "").trim();
    if (validThemes.includes(requested)) {
      applyTheme(requested);
      outputText = `Switched profile theme to '${requested}'.`;
    } else {
      outputText = `Unknown theme '${requested}'. Options: workbench, swiss, terminal, blueprint.`;
    }
  }

  const cmdLine = document.createElement("div");
  cmdLine.innerHTML = `<span class="prompt">$</span> ${cmd}`;
  const respLine = document.createElement("div");
  respLine.className = "out-line";
  respLine.textContent = outputText || `Unknown command: '${cmd}'. Try 'help'.`;

  miniOutput.appendChild(cmdLine);
  miniOutput.appendChild(respLine);
  miniOutput.scrollTop = miniOutput.scrollHeight;
  miniInput.value = "";
});

// Command Palette Modal (Cmd/Ctrl+K)
const cliModal = document.getElementById("cli-modal");
const openCli = document.getElementById("open-cli");
const closeCli = document.getElementById("close-cli");

openCli.addEventListener("click", () => {
  cliModal.hidden = false;
});

closeCli.addEventListener("click", () => {
  cliModal.hidden = true;
});

cliModal.addEventListener("click", (e) => {
  if (e.target === cliModal) cliModal.hidden = true;
});

document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cliModal.hidden = !cliModal.hidden;
  } else if (e.key === "Escape") {
    cliModal.hidden = true;
  }
});

document.querySelectorAll("[data-cmd-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchView(btn.getAttribute("data-cmd-view"));
    cliModal.hidden = true;
  });
});

document.querySelectorAll("[data-cmd-theme]").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTheme(btn.getAttribute("data-cmd-theme"));
    cliModal.hidden = true;
  });
});

document.querySelectorAll("[data-cmd-template]").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTemplate(btn.getAttribute("data-cmd-template"));
    cliModal.hidden = true;
  });
});
