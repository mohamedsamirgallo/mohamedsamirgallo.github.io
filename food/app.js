/* كشري هند - منطق الموقع: المنيو + السلة + رسالة الواتساب */
(function () {
  "use strict";

  var S = window.SHOP;
  var KEY = "kosharyhind_cart_v1";

  var state = { items: {}, type: "takeaway", name: "", addr: "" };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (saved && typeof saved === "object") {
      state.items = saved.items || {};
      state.type = saved.type === "delivery" ? "delivery" : "takeaway";
      state.name = saved.name || "";
      state.addr = saved.addr || "";
    }
  } catch (e) {}

  var allItems = [];
  S.sections.forEach(function (sec) {
    sec.items.forEach(function (it) {
      allItems.push(it);
    });
  });
  function findItem(id) {
    for (var i = 0; i < allItems.length; i++) if (allItems[i].id === id) return allItems[i];
    return null;
  }
  function money(n) { return n + " " + S.currency; }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* ---------- تعبئة النصوص من الإعدادات ---------- */
  document.title = S.name + " - اطلب أونلاين";
  document.getElementById("shopName").textContent = S.name;
  document.getElementById("shopTagline").textContent = S.tagline;
  document.getElementById("heroTitle").textContent = S.heroTitle;
  document.getElementById("heroSub").textContent = S.heroSub;
  document.getElementById("heroImg").src = S.heroImg;
  document.getElementById("infoHours").textContent = S.hours;
  document.getElementById("infoAddress").textContent = S.address;
  document.getElementById("infoDelivery").textContent =
    "التوصيل " + money(S.deliveryFee) + " داخل المدينة - أو استلم من الفرع سفري";
  document.getElementById("footName").textContent = S.name;
  document.getElementById("callText").textContent = S.phoneDisplay;
  var callBtn = document.getElementById("callBtn");
  callBtn.href = "tel:+" + WHATSAPP_NUMBER;

  /* ---------- بناء المنيو ---------- */
  var cats = document.getElementById("cats");
  var menu = document.getElementById("menu");

  S.sections.forEach(function (sec) {
    var chip = document.createElement("a");
    chip.className = "cat";
    chip.href = "#sec-" + sec.id;
    chip.textContent = sec.title;
    chip.dataset.sec = sec.id;
    cats.appendChild(chip);

    var block = document.createElement("section");
    block.className = "section";
    block.id = "sec-" + sec.id;

    var head = document.createElement("div");
    head.className = "section-head";
    var h2 = document.createElement("h2");
    h2.textContent = sec.title;
    var rule = document.createElement("span");
    rule.className = "rule";
    head.appendChild(h2);
    head.appendChild(rule);
    block.appendChild(head);

    sec.items.forEach(function (it) {
      var el = document.createElement("article");
      el.className = "item";
      el.dataset.id = it.id;
      el.innerHTML =
        '<img src="' + it.img + '" alt="' + it.name + '" loading="lazy">' +
        '<div class="item-body">' +
          '<div class="item-name">' + it.name + "</div>" +
          '<div class="item-desc">' + it.desc + "</div>" +
          '<div class="item-foot">' +
            '<div class="price">' + money(it.price) + "</div>" +
            '<button class="add" type="button" data-add="' + it.id + '">أضف +</button>' +
            '<div class="stepper">' +
              '<button type="button" data-dec="' + it.id + '" aria-label="تقليل">−</button>' +
              "<span data-qty=\"" + it.id + '">0</span>' +
              '<button type="button" data-inc="' + it.id + '" aria-label="زيادة">+</button>' +
            "</div>" +
          "</div>" +
        "</div>";
      block.appendChild(el);
    });
    menu.appendChild(block);
  });

  /* ---------- السلة ---------- */
  function qtyOf(id) { return state.items[id] || 0; }
  function lines() {
    var out = [];
    Object.keys(state.items).forEach(function (id) {
      var it = findItem(id);
      var q = state.items[id] || 0;
      if (it && q > 0) out.push({ item: it, qty: q, total: it.price * q });
    });
    return out;
  }
  function subtotal() {
    return lines().reduce(function (a, l) { return a + l.total; }, 0);
  }
  function count() {
    return lines().reduce(function (a, l) { return a + l.qty; }, 0);
  }
  function deliveryFee() {
    return state.type === "delivery" && count() > 0 ? S.deliveryFee : 0;
  }

  function setQty(id, q) {
    if (q <= 0) delete state.items[id];
    else state.items[id] = Math.min(q, 99);
    save();
    render();
  }

  function render() {
    /* حالات الأصناف */
    Array.prototype.forEach.call(menu.querySelectorAll(".item"), function (el) {
      var id = el.dataset.id;
      var q = qtyOf(id);
      el.classList.toggle("has-qty", q > 0);
      var span = el.querySelector('[data-qty="' + id + '"]');
      if (span) span.textContent = q;
    });

    var c = count();
    var sub = subtotal();
    var fee = deliveryFee();
    var bar = document.getElementById("cartbar");
    bar.hidden = c === 0;
    document.getElementById("barCount").textContent = c;
    document.getElementById("barTotal").textContent = money(sub + fee);

    /* بنود السلة */
    var box = document.getElementById("cartItems");
    var rows = lines();
    if (!rows.length) {
      box.innerHTML = '<div class="cart-empty">السلة فاضية. اختار من المنيو وابدأ الطلب.</div>';
    } else {
      box.innerHTML = rows.map(function (l) {
        return (
          '<div class="cart-row">' +
            '<img src="' + l.item.img + '" alt="' + l.item.name + '">' +
            '<div class="cr-body">' +
              '<div class="cr-name">' + l.item.name + "</div>" +
              '<div class="cr-price">' + l.qty + " × " + money(l.item.price) + " = " + money(l.total) + "</div>" +
            "</div>" +
            '<div class="stepper">' +
              '<button type="button" data-dec="' + l.item.id + '" aria-label="تقليل">−</button>' +
              "<span>" + l.qty + "</span>" +
              '<button type="button" data-inc="' + l.item.id + '" aria-label="زيادة">+</button>' +
            "</div>" +
          "</div>"
        );
      }).join("");
    }

    document.getElementById("sumSubtotal").textContent = money(sub);
    document.getElementById("sumDeliveryRow").hidden = state.type !== "delivery";
    document.getElementById("sumDelivery").textContent = money(fee);
    document.getElementById("sumTotal").textContent = money(sub + fee);

    /* نوع الطلب */
    Array.prototype.forEach.call(document.querySelectorAll("#typeSeg .seg"), function (b) {
      b.classList.toggle("active", b.dataset.type === state.type);
    });
    document.getElementById("addrField").hidden = state.type !== "delivery";
    document.getElementById("addrHint").textContent =
      "رسوم التوصيل " + money(S.deliveryFee) + " - التوصيل داخل المدينة";

    var wa = document.getElementById("waBtn");
    wa.classList.toggle("disabled", c === 0);
    wa.setAttribute("href", waLink());
  }

  /* ---------- رسالة الواتساب ---------- */
  function buildMessage() {
    var rows = lines();
    var sub = subtotal();
    var fee = deliveryFee();
    var L = [];
    L.push("طلب جديد من " + S.name);
    L.push("نوع الطلب: " + (state.type === "delivery" ? "توصيل" : "سفري"));
    if (state.name.trim()) L.push("الاسم: " + state.name.trim());
    if (state.type === "delivery" && state.addr.trim()) L.push("العنوان: " + state.addr.trim());
    L.push("");
    L.push("الطلب:");
    rows.forEach(function (l) {
      L.push("• " + l.item.name + " × " + l.qty + " = " + money(l.total));
    });
    L.push("");
    L.push("المجموع: " + money(sub));
    if (fee > 0) L.push("التوصيل: " + money(fee));
    L.push("الإجمالي: " + money(sub + fee));
    L.push("");
    L.push("مستني تأكيد الطلب من فضلكم.");
    return L.join("\n");
  }
  function waLink() {
    if (!count()) return "#";
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(buildMessage());
  }

  /* ---------- التفاعل ---------- */
  document.addEventListener("click", function (ev) {
    var t = ev.target.closest("[data-add],[data-inc],[data-dec],[data-close],.cat,.seg");
    if (!t) return;

    if (t.hasAttribute("data-add")) {
      var id = t.getAttribute("data-add");
      setQty(id, qtyOf(id) + 1);
      toast("تمت الإضافة: " + findItem(id).name);
      return;
    }
    if (t.hasAttribute("data-inc")) { var i1 = t.getAttribute("data-inc"); setQty(i1, qtyOf(i1) + 1); return; }
    if (t.hasAttribute("data-dec")) { var i2 = t.getAttribute("data-dec"); setQty(i2, qtyOf(i2) - 1); return; }
    if (t.hasAttribute("data-close")) { closeSheet(); return; }
    if (t.classList.contains("seg")) { state.type = t.dataset.type; save(); render(); return; }
  });

  document.getElementById("custName").value = state.name;
  document.getElementById("custAddr").value = state.addr;
  document.getElementById("custName").addEventListener("input", function () {
    state.name = this.value; save(); render();
  });
  document.getElementById("custAddr").addEventListener("input", function () {
    state.addr = this.value; save(); render();
  });

  document.getElementById("clearCart").addEventListener("click", function () {
    state.items = {};
    save(); render(); toast("تم تفريغ السلة");
  });

  var waBtn = document.getElementById("waBtn");
  waBtn.addEventListener("click", function (ev) {
    var err = document.getElementById("cartError");
    err.hidden = true;
    if (!count()) { ev.preventDefault(); return; }
    if (state.type === "delivery" && !state.addr.trim()) {
      ev.preventDefault();
      err.textContent = "اكتب العنوان الأول عشان الطلب يوصلك.";
      err.hidden = false;
      document.getElementById("custAddr").focus();
      return;
    }
    waBtn.setAttribute("href", waLink());
  });

  var sheet = document.getElementById("sheet");
  function openSheet() {
    render();
    sheet.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeSheet() {
    sheet.hidden = true;
    document.body.style.overflow = "";
  }
  document.getElementById("openCart").addEventListener("click", openSheet);

  /* تمييز القسم الحالي */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id.replace("sec-", "");
        Array.prototype.forEach.call(cats.querySelectorAll(".cat"), function (c) {
          c.classList.toggle("active", c.dataset.sec === id);
        });
      });
    }, { rootMargin: "-120px 0px -70% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".section"), function (s) { io.observe(s); });
  }

  /* toast */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 1600);
  }

  render();
})();
