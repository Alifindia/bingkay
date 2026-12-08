(function () {
        const tabLabels = {
          overview: "Ringkasan & Pesanan",
          catalog: "Katalog Kartu & Link Mayar",
          "mayar-settings": "Pengaturan Mayar & Toko",
        };

        function switchAdminTab(tab) {
          document.querySelectorAll(".admin-tab-section").forEach((s) => s.classList.add("d-none"));
          document.getElementById("admin-tab-" + tab)?.classList.remove("d-none");
          document.querySelectorAll(".js-admin-tab").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-tab") === tab);
          });
          document.getElementById("adminBreadcrumb").textContent = tabLabels[tab] || "Admin";
        }

        document.querySelectorAll(".js-admin-tab").forEach((btn) => {
          btn.addEventListener("click", () => switchAdminTab(btn.getAttribute("data-tab")));
        });

        // Prototype data bridge shared with the landing page in this browser.
        const orderStoreKey = "kartaar.orders";
        const readOrders = () => { try { return JSON.parse(localStorage.getItem(orderStoreKey) || "[]"); } catch (_) { return []; } };
        const adminBody = document.getElementById("adminOrdersTableBody");
        function renderPrototypeOrders() {
          adminBody.querySelectorAll("tr[data-prototype-order]").forEach((row) => row.remove());
          readOrders().forEach((order) => {
            const tr = document.createElement("tr"); tr.dataset.prototypeOrder = order.id;
            [order.invoice, order.buyer + " · " + order.whatsapp, order.title, order.method, "Rp " + Number(order.price).toLocaleString("id-ID")].forEach((value) => { const td = document.createElement("td"); td.textContent = value; tr.appendChild(td); });
            const status = document.createElement("td"); status.className = order.status === "active" ? "status-text-paid" : "status-text-pending js-order-status-cell"; status.textContent = order.status === "active" ? "Aktif (demo)" : "Menunggu pembayaran (demo)"; tr.appendChild(status);
            const action = document.createElement("td"); action.className = "text-end";
            const activate = document.createElement("button"); activate.type = "button"; activate.className = "btn btn-accent btn-sm"; activate.textContent = order.status === "active" ? "Aktif" : "Aktifkan (demo)"; activate.disabled = order.status === "active";
            activate.addEventListener("click", () => { const all = readOrders(); const found = all.find((item) => item.id === order.id); if (found) { found.status = "active"; localStorage.setItem(orderStoreKey, JSON.stringify(all)); renderPrototypeOrders(); } });
            action.appendChild(activate); tr.appendChild(action); adminBody.prepend(tr);
          });
        }

        // Order search filter
        const searchInput = document.getElementById("adminOrderSearch");
        searchInput.addEventListener("input", () => {
          const q = searchInput.value.toLowerCase();
          document.querySelectorAll("#adminOrdersTableBody tr").forEach((row) => {
            row.classList.toggle("d-none", !row.textContent.toLowerCase().includes(q));
          });
        });

        // Copy AR Link feedback
        document.querySelectorAll(".js-copy-ar-link").forEach((btn) => {
          btn.addEventListener("click", () => {
            const link = btn.getAttribute("data-link");
            navigator.clipboard?.writeText("https://" + link);
            btn.textContent = "Tersalin";
            setTimeout(() => {
              btn.textContent = "Salin Link AR";
            }, 1500);
          });
        });

        // Activate manual order simulation
        document.querySelectorAll(".js-activate-manual").forEach((btn) => {
          btn.addEventListener("click", () => {
            const row = btn.closest("tr");
            const statusCell = row.querySelector(".js-order-status-cell");
            statusCell.textContent = "Aktif (Verifikasi Manual)";
            statusCell.classList.remove("status-text-pending");
            statusCell.classList.add("status-text-paid");
            btn.textContent = "Aktif";
            btn.disabled = true;
            btn.classList.remove("btn-accent");
            btn.classList.add("btn-outline-clean");
          });
        });

        // Add Catalog Modal simulation (appends static row in memory)
        const addCatalogModal = new bootstrap.Modal(document.getElementById("addCatalogModal"));
        document.getElementById("addCatalogForm").addEventListener("submit", (e) => {
          e.preventDefault();
          const title = document.getElementById("newCardTitle").value;
          const cat = document.getElementById("newCardCategory").value;
          const price = Number(document.getElementById("newCardPrice").value).toLocaleString("id-ID");
          const slug = document.getElementById("newCardMayarLink").value;

          const tr = document.createElement("tr");
          [title, cat, slug, "Rp " + price, "Aktif"].forEach((value, index) => {
            const td = document.createElement("td"); td.textContent = value;
            if (index === 0) td.className = "fw-semibold";
            if (index === 1) td.className = "meta-line";
            if (index === 2) td.className = "font-mono-num small";
            if (index === 3) td.className = "text-end font-mono-num";
            if (index === 4) td.className = "status-text-paid";
            tr.appendChild(td);
          });
          document.getElementById("adminCatalogBody").prepend(tr);
          e.target.reset();
          addCatalogModal.hide();
          switchAdminTab("catalog");
        });

        renderPrototypeOrders();
        // Mayar settings feedback
        document.getElementById("mayarSettingsForm").addEventListener("submit", (e) => {
          e.preventDefault();
          document.getElementById("settingsFeedback").textContent =
            "Pengaturan Mayar tersimpan di tampilan sesi ini.";
        });
      })();
