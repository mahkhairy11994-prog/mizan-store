/* ==========================================================================
   ميزان (Mizan) — Interactive Storefront Logic
   ========================================================================== */

(() => {
  // Replace with the store's actual WhatsApp number (country code + number, no + or spaces)
  const WHATSAPP_NUMBER = "2010XXXXXXXX";

  const COLOR_DATA = {
    ivory: {
      name: "عاجي",
      hex: "#F5F0E6",
      img: "assets/mizan-ivory.jpg",
      alt: "معطف ميزان المنسدل باللون العاجي",
      note: "درجة عاجية دافئة تعكس صفاء الإطلالة وتنسجم بسهولة مع الإكسسوارات الذهبية."
    },
    beige: {
      name: "بيج رملي",
      hex: "#D8C8B0",
      img: "assets/mizan-beige.jpg",
      alt: "معطف ميزان المنسدل باللون البيج الرملي",
      note: "لون رملي هادئ يليق بالنهار والاجتماعات العملية ويمنحكِ مظهراً راقياً ومتجدداً."
    },
    navy: {
      name: "كحلي ليلي",
      hex: "#172940",
      img: "assets/mizan-navy.jpg",
      alt: "معطف ميزان المنسدل باللون الكحلي الليلي",
      note: "كحلي عميق كلاسيكي يبرز فخامة الأزرار الذهبية المطفية ويكتمل للمناسبات المسائية."
    }
  };

  let state = {
    color: "ivory",
    size: "M",
    unit: "cm"
  };

  // Elements
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  const mainProductImg = document.getElementById("mainProductImg");
  const captionDot = document.getElementById("captionDot");
  const captionColorName = document.getElementById("captionColorName");
  const selectedColorLabel = document.getElementById("selectedColorLabel");
  const colorNote = document.getElementById("colorNote");

  const selectedSizeLabel = document.getElementById("selectedSizeLabel");

  const summaryThumb = document.getElementById("summaryThumb");
  const summaryColorDot = document.getElementById("summaryColorDot");
  const summaryColorName = document.getElementById("summaryColorName");
  const summarySize = document.getElementById("summarySize");

  const orderForm = document.getElementById("orderForm");
  const orderConfirmation = document.getElementById("orderConfirmation");
  const orderRefCode = document.getElementById("orderRefCode");
  const copyRefBtn = document.getElementById("copyRefBtn");
  const confirmSummaryList = document.getElementById("confirmSummaryList");
  const newOrderBtn = document.getElementById("newOrderBtn");

  const customerCity = document.getElementById("customerCity");
  const otherCityWrap = document.getElementById("otherCityWrap");
  const otherCityInput = document.getElementById("otherCityInput");

  // Header scroll state
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  });

  // Mobile navigation toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Preload color images for smooth switching
  Object.values(COLOR_DATA).forEach((item) => {
    const img = new Image();
    img.src = item.img;
  });

  // Sync Color Selection Across Whole Page
  function setColor(colorKey, scrollToProduct = false) {
    if (!COLOR_DATA[colorKey]) return;
    state.color = colorKey;
    const info = COLOR_DATA[colorKey];

    // Smooth crossfade on main gallery image
    if (mainProductImg.getAttribute("src") !== info.img) {
      mainProductImg.classList.add("is-switching");
      setTimeout(() => {
        mainProductImg.src = info.img;
        mainProductImg.alt = info.alt;
        mainProductImg.classList.remove("is-switching");
      }, 160);
    }

    // Labels & Dots
    captionDot.style.backgroundColor = info.hex;
    captionColorName.textContent = info.name;
    selectedColorLabel.textContent = info.name;
    colorNote.textContent = info.note;

    // Order summary sync
    summaryThumb.src = info.img;
    summaryThumb.alt = info.alt;
    summaryColorDot.style.backgroundColor = info.hex;
    summaryColorName.textContent = info.name;

    // Hero swatches
    document.querySelectorAll(".swatch-btn").forEach((btn) => {
      const active = btn.dataset.color === colorKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    // Gallery thumbnails
    document.querySelectorAll(".thumb-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.color === colorKey);
    });

    // Trio cards
    document.querySelectorAll(".trio-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.color === colorKey);
    });

    // Order form color radios
    document.querySelectorAll("#formColorGroup .form-swatch-label").forEach((label) => {
      const active = label.dataset.color === colorKey;
      label.classList.toggle("active", active);
      const input = label.querySelector("input");
      if (input) input.checked = active;
    });

    if (scrollToProduct) {
      document.getElementById("product").scrollIntoView({ behavior: "smooth" });
    }
  }

  // Sync Size Selection Across Whole Page
  function setSize(sizeKey) {
    state.size = sizeKey;
    selectedSizeLabel.textContent = sizeKey;
    summarySize.textContent = sizeKey;

    // Hero size buttons
    document.querySelectorAll(".size-btn").forEach((btn) => {
      const active = btn.dataset.size === sizeKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    // Size table rows
    document.querySelectorAll("#sizeTable tbody tr").forEach((row) => {
      const active = row.dataset.size === sizeKey;
      row.classList.toggle("selected-row", active);
      const pickBtn = row.querySelector(".pick-size-btn");
      if (pickBtn) {
        pickBtn.textContent = active ? "محدد ✓" : `اختاري ${row.dataset.size}`;
      }
    });

    // Order form size radios
    document.querySelectorAll("#formSizeGroup .form-size-label").forEach((label) => {
      const active = label.dataset.size === sizeKey;
      label.classList.toggle("active", active);
      const input = label.querySelector("input");
      if (input) input.checked = active;
    });
  }

  // Color triggers
  document.querySelectorAll(".swatch-btn, .thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => setColor(btn.dataset.color));
  });

  document.querySelectorAll(".trio-card").forEach((card) => {
    card.addEventListener("click", () => setColor(card.dataset.color, true));
  });

  document.querySelectorAll("#formColorGroup .form-swatch-label").forEach((label) => {
    label.addEventListener("click", () => setColor(label.dataset.color));
  });

  // Size triggers
  document.querySelectorAll(".size-btn").forEach((btn) => {
    btn.addEventListener("click", () => setSize(btn.dataset.size));
  });

  document.querySelectorAll("#sizeTable tbody tr").forEach((row) => {
    row.addEventListener("click", () => {
      setSize(row.dataset.size);
    });
  });

  document.querySelectorAll("#formSizeGroup .form-size-label").forEach((label) => {
    label.addEventListener("click", () => setSize(label.dataset.size));
  });

  // Size Chart Unit Toggle (cm <-> in)
  function convertRangeToInches(cmText) {
    return cmText
      .split("–")
      .map((num) => (parseFloat(num) / 2.54).toFixed(1).replace(/\.0$/, ""))
      .join("–");
  }

  document.querySelectorAll(".unit-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const unit = btn.dataset.unit;
      if (unit === state.unit) return;
      state.unit = unit;

      document.querySelectorAll(".unit-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.unit === unit);
      });

      document.querySelectorAll(".unit-label").forEach((lbl) => {
        lbl.textContent = unit === "cm" ? "سم" : "إنش";
      });

      document.querySelectorAll("#sizeTable td[data-cm]").forEach((td) => {
        const cmVal = td.dataset.cm;
        td.textContent = unit === "cm" ? cmVal : convertRangeToInches(cmVal);
      });
    });
  });

  // Show/hide custom city input
  customerCity.addEventListener("change", () => {
    const isOther = customerCity.value === "أخرى";
    otherCityWrap.style.display = isOther ? "flex" : "none";
    if (!isOther) {
      otherCityInput.value = "";
      document.getElementById("otherCityError").classList.remove("visible");
      otherCityInput.classList.remove("invalid");
    }
  });

  // Validation Helpers
  function setFieldError(inputEl, errorEl, hasError) {
    inputEl.classList.toggle("invalid", hasError);
    errorEl.classList.toggle("visible", hasError);
  }

  function normalizeDigits(str) {
    // Convert Arabic-Indic digits to Western digits for validation
    return str.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  }

  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("customerName");
    const phoneInput = document.getElementById("customerPhone");
    const nameError = document.getElementById("nameError");
    const phoneError = document.getElementById("phoneError");
    const cityError = document.getElementById("cityError");
    const otherCityError = document.getElementById("otherCityError");

    const nameVal = nameInput.value.trim();
    const phoneDigits = normalizeDigits(phoneInput.value).replace(/\D/g, "");
    const citySelectVal = customerCity.value;
    const isOtherCity = citySelectVal === "أخرى";
    const finalCity = isOtherCity ? otherCityInput.value.trim() : citySelectVal;

    const nameInvalid = nameVal.length < 2;
    const phoneInvalid = phoneDigits.length < 9 || phoneDigits.length > 15;
    const cityInvalid = !citySelectVal;
    const otherCityInvalid = isOtherCity && finalCity.length < 2;

    setFieldError(nameInput, nameError, nameInvalid);
    setFieldError(phoneInput, phoneError, phoneInvalid);
    setFieldError(customerCity, cityError, cityInvalid);
    if (isOtherCity) {
      setFieldError(otherCityInput, otherCityError, otherCityInvalid);
    }

    if (nameInvalid || phoneInvalid || cityInvalid || otherCityInvalid) {
      return;
    }

    // Generate reference number
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const ref = `MZN-2026-${randomNum}`;
    orderRefCode.textContent = ref;

    const colorName = COLOR_DATA[state.color].name;
    confirmSummaryList.innerHTML = "";
    const rows = [
      ["الاسم", nameVal],
      ["رقم الموبايل", phoneInput.value.trim()],
      ["المدينة", finalCity],
      ["اللون", colorName],
      ["المقاس", state.size],
      ["الإجمالي", "890 ر.س (شامل الشحن)"]
    ];

    rows.forEach(([label, val]) => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = label;
      const strong = document.createElement("strong");
      strong.textContent = val;
      if (label === "رقم الموبايل") {
        strong.style.direction = "ltr";
      }
      li.appendChild(span);
      li.appendChild(strong);
      confirmSummaryList.appendChild(li);
    });

    const whatsappFallbackBtn = document.getElementById("whatsappFallbackBtn");
    const phoneDisplay = phoneInput.value.trim();
    const messageLines = [
      "مرحباً ميزان، أرغب في تأكيد طلبي:",
      `رقم الطلب: ${ref}`,
      "المنتج: معطف ميزان المنسدل",
      `الاسم: ${nameVal}`,
      `الهاتف: ${phoneDisplay}`,
      `المدينة: ${finalCity}`,
      `اللون: ${colorName}`,
      `المقاس: ${state.size}`,
      "الإجمالي: 890 ر.س (شامل الشحن)"
    ];
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;

    if (whatsappFallbackBtn) {
      whatsappFallbackBtn.href = whatsappUrl;
    }

    orderForm.style.display = "none";
    orderConfirmation.classList.add("visible");
    orderConfirmation.scrollIntoView({ behavior: "smooth", block: "center" });

    // Open WhatsApp automatically with the pre-filled order details
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });

  // Copy reference code
  copyRefBtn.addEventListener("click", () => {
    const code = orderRefCode.textContent.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        copyRefBtn.textContent = "تم النسخ ✓";
        setTimeout(() => (copyRefBtn.textContent = "نسخ"), 1800);
      });
    }
  });

  // Submit another order
  newOrderBtn.addEventListener("click", () => {
    orderForm.reset();
    otherCityWrap.style.display = "none";
    setColor(state.color);
    setSize(state.size);
    orderConfirmation.classList.remove("visible");
    orderForm.style.display = "block";
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Initialize defaults
  setColor("ivory");
  setSize("M");
})();
