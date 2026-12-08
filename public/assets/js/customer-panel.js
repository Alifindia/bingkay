(function () {
        const tabLabels = {
          orders: "Kartu Ucapan Saya",
          editor: "Edit Ucapan Mandiri",
          billing: "Riwayat Tagihan Mayar",
        };

        function switchTab(tabName) {
          document.querySelectorAll(".tab-pane-section").forEach((el) => el.classList.add("d-none"));
          document.getElementById("tab-" + tabName)?.classList.remove("d-none");
          document.querySelectorAll(".js-tab-btn").forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
          });
          document.getElementById("breadcrumbTitle").textContent = tabLabels[tabName] || "Panel Pelanggan";
        }

        document.querySelectorAll(".js-tab-btn").forEach((btn) => {
          btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
        });

        // Prototype data bridge: orders created on the landing page are shared through this browser's localStorage.
        const orderStoreKey = "kartaar.orders";
        const readOrders = () => { try { return JSON.parse(localStorage.getItem(orderStoreKey) || "[]"); } catch (_) { return []; } };
        const orderBody = document.getElementById("customerOrdersBody");
        function renderPrototypeOrders() {
          orderBody.querySelectorAll("tr[data-prototype-order]").forEach((row) => row.remove());
          readOrders().forEach((order) => {
            const row = document.createElement("tr");
            row.dataset.prototypeOrder = order.id;
            row.dataset.status = order.status === "active" ? "active" : "pending";
            const values = [order.invoice, order.title + " · Untuk " + order.recipient + " · Rp " + Number(order.price).toLocaleString("id-ID"), order.status === "active" ? order.link : "Belum aktif", order.status === "active" ? "Aktif (demo)" : "Menunggu pembayaran (demo)", "0"];
            values.forEach((value, index) => { const td = document.createElement("td"); td.textContent = value; if (index === 0) td.className = "font-mono-num"; row.appendChild(td); });
            const action = document.createElement("td"); action.className = "text-end";
            const edit = document.createElement("button"); edit.type = "button"; edit.className = "btn btn-outline-clean btn-sm me-1"; edit.textContent = "Edit";
            edit.addEventListener("click", () => { editCardSelect.value = order.title; editRecipient.value = order.recipient; editMessage.value = order.message; syncEditorPreview(); switchTab("editor"); window.currentEditingOrder = order.id; });
            const share = document.createElement("button"); share.type = "button"; share.className = "btn btn-outline-clean btn-sm"; share.textContent = "QR & Share";
            share.addEventListener("click", () => { qrModalTitle.textContent = order.title; qrShareLinkInput.value = order.link; document.getElementById("qrCodeImage").src = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" + encodeURIComponent(order.link); copyFeedback.textContent = "QR untuk tautan prototype. Pastikan halaman tujuan sudah di-host agar bisa dibuka penerima."; qrModal.show(); });
            action.append(edit, share); row.appendChild(action); orderBody.prepend(row);
          });
        }

        // Filter orders table
        const filterSelect = document.getElementById("customerFilterStatus");
        filterSelect.addEventListener("change", () => {
          const val = filterSelect.value;
          document.querySelectorAll("#customerOrdersBody tr").forEach((row) => {
            const st = row.getAttribute("data-status");
            row.classList.toggle("d-none", val !== "all" && st !== val);
          });
        });

        // Open Editor with row data
        const editCardSelect = document.getElementById("editCardSelect");
        const editRecipient = document.getElementById("editRecipient");
        const editMessage = document.getElementById("editMessage");
        const editMusic = document.getElementById("editMusic");
        const livePreviewCardTitle = document.getElementById("livePreviewCardTitle");
        const livePreviewRecipient = document.getElementById("livePreviewRecipient");
        const livePreviewMessage = document.getElementById("livePreviewMessage");
        const livePreviewMusic = document.getElementById("livePreviewMusic");
        const editorSaveStatus = document.getElementById("editorSaveStatus");

        function syncEditorPreview() {
          livePreviewCardTitle.textContent = editCardSelect.value;
          livePreviewRecipient.textContent = "Untuk " + (editRecipient.value || "Penerima Spesial");
          livePreviewMessage.textContent = editMessage.value;
          livePreviewMusic.textContent = "Audio: " + editMusic.value;
        }

        document.querySelectorAll(".js-open-editor").forEach((btn) => {
          btn.addEventListener("click", () => {
            editCardSelect.value = btn.getAttribute("data-title") || "";
            editRecipient.value = btn.getAttribute("data-recipient") || "";
            editMessage.value = btn.getAttribute("data-msg") || "";
            syncEditorPreview();
            switchTab("editor");
          });
        });

        [editRecipient, editMessage, editMusic].forEach((el) => {
          el.addEventListener("input", () => {
            editorSaveStatus.textContent = "Perubahan belum disimpan";
            syncEditorPreview();
          });
        });

        document.getElementById("editorForm").addEventListener("submit", (e) => {
          e.preventDefault();
          const currentId = window.currentEditingOrder;
          if (currentId) {
            const orders = readOrders();
            const order = orders.find((item) => item.id === currentId);
            if (order) { order.recipient = editRecipient.value.trim(); order.message = editMessage.value.trim(); order.title = editCardSelect.value; localStorage.setItem(orderStoreKey, JSON.stringify(orders)); }
          }
          editorSaveStatus.textContent = "Tersimpan di browser ini (prototype)";
          renderPrototypeOrders();
        });

        // QR Share Modal
        const qrModal = new bootstrap.Modal(document.getElementById("qrShareModal"));
        const qrModalTitle = document.getElementById("qrModalTitle");
        const qrShareLinkInput = document.getElementById("qrShareLinkInput");
        const copyFeedback = document.getElementById("copyFeedback");

        document.querySelectorAll(".js-show-qr").forEach((btn) => {
          btn.addEventListener("click", () => {
            qrModalTitle.textContent = btn.getAttribute("data-title") || "Bagikan Kartu Ucapan AR";
            qrShareLinkInput.value = btn.getAttribute("data-link") || "https://kartaar.id/demo";
            document.getElementById("qrCodeImage").src = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" + encodeURIComponent(qrShareLinkInput.value);
            copyFeedback.textContent = "Siap dibagikan ke WhatsApp atau ditempel di kotak kado.";
            qrModal.show();
          });
        });

        document.getElementById("copyShareLinkBtn").addEventListener("click", () => {
          navigator.clipboard?.writeText(qrShareLinkInput.value);
          copyFeedback.textContent = "Link berhasil disalin ke clipboard.";
        });

        document.getElementById("shareWaBtn").addEventListener("click", () => {
          const text = "Lihat kartu ucapan AR ini: " + qrShareLinkInput.value;
          window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
          copyFeedback.textContent = "WhatsApp dibuka dengan tautan kartu.";
        });

        renderPrototypeOrders();
        // Static Mayar Pay Button feedback
        document.querySelectorAll(".js-pay-mayar-static").forEach((btn) => {
          btn.addEventListener("click", () => {
            const inv = btn.getAttribute("data-invoice");
            const amt = btn.getAttribute("data-amount");
            btn.textContent = "Link Mayar Siap (" + inv + ")";
            btn.classList.remove("btn-accent");
            btn.classList.add("btn-outline-clean");
            btn.setAttribute("title", "Simulasi redirect ke halaman Mayar untuk tagihan " + amt);
          });
        });
      })();
