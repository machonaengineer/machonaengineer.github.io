(function () {
  const body = document.body;
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const siteNav = document.querySelector("[data-site-nav]");

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      siteNav.classList.toggle("is-open", !isOpen);
      body.classList.toggle("is-menu-open", !isOpen);
    });

    siteNav.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLAnchorElement)) return;
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
      body.classList.remove("is-menu-open");
    });
  }

  document.querySelectorAll("[data-faq-button]").forEach((button) => {
    const panelId = button.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      panel.classList.toggle("is-open", !isOpen);
    });
  });

  document.querySelectorAll("[data-search-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const type = formData.get("search_type") || "projects";
      const params = new URLSearchParams();

      ["keyword", "role", "work_style", "location"].forEach((key) => {
        const value = String(formData.get(key) || "").trim();
        if (value) params.set(key, value);
      });

      const basePath = type === "jobs" ? "jobs.html" : "projects.html";
      const query = params.toString();
      window.location.href = query ? `${basePath}?${query}` : basePath;
    });
  });

  const params = new URLSearchParams(window.location.search);
  const sourceJobId = params.get("job_id") || "";
  const sourceJobTitle = params.get("job_title") || "";
  const sourceJobUrl = params.get("job_url") || document.referrer || "";
  const inquiryType = params.get("inquiry_type") || (sourceJobId ? "career" : "");

  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    const message = form.querySelector("[data-form-message]");
    const context = form.querySelector("[data-application-context]");

    const setFieldValue = (name, value) => {
      const field = form.querySelector(`[name="${name}"]`);
      if (field && value) field.value = value;
    };

    if (sourceJobId) {
      setFieldValue("source_type", "job");
      setFieldValue("source_job_id", sourceJobId);
      setFieldValue("source_job_title", sourceJobTitle);
      setFieldValue("source_job_url", sourceJobUrl);

      if (context) {
        const titleText = sourceJobTitle ? ` / ${sourceJobTitle}` : "";
        context.hidden = false;
        context.textContent = `応募元求人: ${sourceJobId}${titleText}`;
      }
    }

    if (inquiryType) {
      const radio = form.querySelector(`input[name="inquiry_type"][value="${inquiryType}"]`);
      if (radio) radio.checked = true;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (message) {
        const jobText = sourceJobId ? `応募元求人ID: ${sourceJobId} も送信対象に含まれます。` : "";
        message.textContent = `入力内容を確認しました。OWLet実装時は送信先フォームに接続してください。${jobText}`;
      }
    });
  });
})();
