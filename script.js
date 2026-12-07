document.getElementById("year").textContent = new Date().getFullYear();

// Profile Theme & Template Switchers
const themeSelect = document.getElementById("theme-select");
const templateSelect = document.getElementById("template-select");
const validThemes = ["workbench", "swiss", "terminal", "blueprint"];
const validTemplates = ["workbench", "cv", "ssh", "dossier"];

function applyTheme(theme) {
  const chosen = validThemes.includes(theme) ? theme : "workbench";
  document.documentElement.setAttribute("data-theme", chosen);
  themeSelect.value = chosen;
  localStorage.setItem("jn-profile-theme", chosen);
}

function applyTemplate(template) {
  const chosen = validTemplates.includes(template) ? template : "workbench";
  document.documentElement.setAttribute("data-template", chosen);
  templateSelect.value = chosen;
  localStorage.setItem("jn-profile-template", chosen);
}

applyTheme(localStorage.getItem("jn-profile-theme") || "workbench");
applyTemplate(localStorage.getItem("jn-profile-template") || "workbench");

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

// Terminal OS Profile Template interactions
const sshForm = document.getElementById("ssh-form");
const sshInput = document.getElementById("ssh-input");
const sshDynamic = document.getElementById("ssh-dynamic");
const sshScreen = document.getElementById("ssh-screen");

const sshOutputs = {
  about:
    "NOTE ABOUT ME: B.E. ECE (8.9 CGPA) -> ~3 yrs at TietoEVRY (Snowflake, Azure, Databricks, SQL Server). Outside work: building K8s ML security scanners, Unicode 16.0 Tulu/Tigalari NLP, FastAPI microservices, and x86 kernels.",
  projects:
    "[01] k8s_security_assessment — 56-rule AST scanner, SBOM unpacker, 349+ SQLite CVEs, GMM + Isolation Forest, Helm v2.0.0 (649+ tests)\n[02] tulu-model — Unicode 16.0 Tigalari engine, 1,000-word lexicon, 1886 Basel Mission Dict OCR, Tulu-NMT\n[03] ecommerce_microservices — FastAPI, Redis, PostgreSQL, Docker Compose, Kubernetes, Razorpay",
  stack:
    "BEYOND RESUME: TypeScript, JS, React 18, React Native, Expo, Tailwind, Vite, FastAPI, Redis, PostgreSQL, K8s, Docker, Helm, Terraform, Prometheus, SARIF, SBOM, CIS K8s, x86 Assembly, Limine, NDN/UDP, NMT, OCR, Unicode 16.0\nCORE RESUME: Snowflake, SQL Server, MySQL, Python, PySpark, C, Azure, Databricks, AWS Glue, Informatica, SnapLogic, Power BI, MongoDB",
  career:
    "2023-2025: Associate Software Engineer @ TietoEVRY (+30% data efficiency, -40% proc load time, -60% deploy time, -95% validation time)\n2022-2023: Trainee Engineer @ TietoEVRY R&D\n2018-2022: B.E. ECE @ MITE (8.9/10) | Certs: Azure Data Fundamentals, Snowflake Badge, Power BI, Gen AI, Tech Utsav, Team Kudos",
};

function runSshCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  if (cmd === "clear") {
    sshDynamic.innerHTML = "";
    return;
  }
  const line = document.createElement("div");
  line.style.marginTop = "0.75rem";
  line.innerHTML = `<span class="prompt">jayantha@blr:~$</span> ${cmd}`;
  const resp = document.createElement("pre");
  resp.style.margin = "0.25rem 0 0";
  resp.style.whiteSpace = "pre-wrap";
  resp.style.color = "#c9d1d9";
  resp.textContent = sshOutputs[cmd] || `Command not found: '${cmd}'. Try: about, projects, stack, career, clear`;
  sshDynamic.appendChild(line);
  sshDynamic.appendChild(resp);
  sshScreen.scrollTop = sshScreen.scrollHeight;
}

if (sshForm) {
  sshForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runSshCommand(sshInput.value);
    sshInput.value = "";
  });
}

document.querySelectorAll("[data-ssh-cmd]").forEach((btn) => {
  btn.addEventListener("click", () => {
    runSshCommand(btn.getAttribute("data-ssh-cmd"));
  });
});
