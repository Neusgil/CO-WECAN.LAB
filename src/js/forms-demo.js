// ==============================
// FORMULARIOS DEMO Y CÁLCULO DE CURSOS (FASE 1)
// ==============================

function showFeedback(element, message, isError) {
  if (!element) {
    return;
  }
  element.textContent = message;
  element.hidden = false;
  element.classList.toggle("is-error", Boolean(isError));
  element.classList.toggle("is-success", !isError);
}

function formatEuro(amount) {
  return `${amount.toLocaleString("es-ES")} €`;
}

function initCoursePicker(form) {
  const checkboxes = Array.from(
    form.querySelectorAll('input[name="courses"][type="checkbox"]')
  );
  const countEl = form.querySelector("[data-courses-count]");
  const totalEl = form.querySelector("[data-courses-total]");
  const toggleAllBtn = form.querySelector("[data-select-all-courses]");

  if (!checkboxes.length) {
    return () => ({ count: 0, total: 0, names: [] });
  }

  const getSelection = () => {
    const selected = checkboxes.filter((cb) => cb.checked);
    const total = selected.reduce(
      (sum, cb) => sum + Number(cb.dataset.price || 0),
      0
    );
    const names = selected.map(
      (cb) => cb.dataset.courseName || cb.value
    );
    return { count: selected.length, total, names };
  };

  const updateSummary = () => {
    const { count, total } = getSelection();

    checkboxes.forEach((cb) => {
      const card = cb.closest(".course-picker__item");
      if (card) {
        card.classList.toggle("is-selected", cb.checked);
      }
    });

    if (countEl) {
      countEl.textContent =
        count === 1
          ? "1 curso seleccionado"
          : `${count} cursos seleccionados`;
    }

    if (totalEl) {
      totalEl.textContent = `Total: ${formatEuro(total)}`;
    }

    if (toggleAllBtn) {
      const allChecked = count === checkboxes.length;
      toggleAllBtn.textContent = allChecked
        ? "Limpiar selección"
        : "Seleccionar los 4";
    }
  };

  // Preselección opcional al llegar desde una ficha de curso (?curso=...)
  const params = new URLSearchParams(window.location.search);
  const preselectedSlug = params.get("curso");
  if (preselectedSlug) {
    checkboxes.forEach((cb) => {
      if (cb.value === preselectedSlug) {
        cb.checked = true;
      }
    });
  }

  checkboxes.forEach((cb) => {
    cb.addEventListener("change", updateSummary);
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      const allChecked = checkboxes.every((cb) => cb.checked);
      checkboxes.forEach((cb) => {
        cb.checked = !allChecked;
      });
      updateSummary();
    });
  }

  updateSummary();
  return getSelection;
}

function initFilePreview(form) {
  const fileInput = form.querySelector('input[type="file"]');
  const fileLabel = form.querySelector("[data-file-label]");
  if (!fileInput || !fileLabel) {
    return;
  }

  const defaultText = fileLabel.textContent;
  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    fileLabel.textContent = file ? file.name : defaultText;
  });
}

function initRegisterForm() {
  const form = document.getElementById("register-form");
  if (!form) {
    return;
  }

  const feedback = document.getElementById("register-feedback");
  const getSelection = initCoursePicker(form);
  initFilePreview(form);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      showFeedback(
        feedback,
        "Revisa los campos obligatorios marcados con * y asegúrate de aceptar el Aviso legal.",
        true
      );
      if (firstInvalid && typeof firstInvalid.focus === "function") {
        firstInvalid.focus();
      }
      return;
    }

    const { count, total, names } = getSelection();
    if (count === 0) {
      showFeedback(
        feedback,
        "Selecciona al menos 1 curso para calcular el total de tu matrícula.",
        true
      );
      const firstCourse = form.querySelector('input[name="courses"]');
      if (firstCourse) {
        firstCourse.focus();
      }
      return;
    }

    showFeedback(
      feedback,
      `Simulación completada (Fase 1): solicitud registrada para ${count} ${
        count === 1 ? "curso" : "cursos"
      } (${names.join(", ")}) — Importe total: ${formatEuro(
        total
      )}. No se han enviado datos a ningún servidor.`,
      false
    );
  });
}

function initPasswordToggles() {
  const buttons = Array.from(
    document.querySelectorAll("[data-toggle-password]")
  );
  buttons.forEach((btn) => {
    const targetId = btn.dataset.togglePassword;
    const input = targetId ? document.getElementById(targetId) : null;
    if (!input) {
      return;
    }

    btn.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.setAttribute("aria-pressed", String(show));

      const label = show ? "Ocultar contraseña" : "Mostrar contraseña";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);

      const showIcon = btn.querySelector(".form-password__icon--show");
      const hideIcon = btn.querySelector(".form-password__icon--hide");
      if (showIcon && hideIcon) {
        showIcon.toggleAttribute("hidden", show);
        hideIcon.toggleAttribute("hidden", !show);
      }
    });
  });
}

function initLoginForm() {
  const form = document.getElementById("login-form");
  if (!form) {
    return;
  }

  const feedback = document.getElementById("login-feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      showFeedback(
        feedback,
        "Introduce un correo electrónico válido y tu contraseña para probar el acceso.",
        true
      );
      if (firstInvalid && typeof firstInvalid.focus === "function") {
        firstInvalid.focus();
      }
      return;
    }

    showFeedback(
      feedback,
      "Validación visual completada (simulación Fase 1): la autenticación real y el acceso exclusivo a los cursos matriculados se habilitarán en Fase 2.",
      false
    );
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) {
    return;
  }

  const feedback = document.getElementById("contact-feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      showFeedback(
        feedback,
        "Completa tu nombre, email, mensaje y acepta el Aviso legal antes de enviar.",
        true
      );
      if (firstInvalid && typeof firstInvalid.focus === "function") {
        firstInvalid.focus();
      }
      return;
    }

    showFeedback(
      feedback,
      "Consulta validada en el navegador (simulación Fase 1). En la versión completa se enviará al correo de soporte de co-Wecan.lab.",
      false
    );
  });
}

initRegisterForm();
initPasswordToggles();
initLoginForm();
initContactForm();
