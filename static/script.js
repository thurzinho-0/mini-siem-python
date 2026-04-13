console.log("JS carregou");

async function loadData() {
    try {
        const response = await fetch("/api/data");
        const data = await response.json();

        console.log("Dados recebidos:", data);

        renderAlerts(data.alerts);
        renderLogs(data.events);
        renderRules(data.rules);
    } catch (error) {
        console.error("Erro ao carregar dados:", error);

        const alertsContainer = document.getElementById("alertsList");
        if (alertsContainer) {
            alertsContainer.innerHTML = `
                <div class="task-item">
                    <div class="task-header">
                        <span class="task-title">Erro ao carregar dados</span>
                        <span class="task-category médio">erro</span>
                    </div>
                    <div class="task-description">
                        Verifique o console do navegador e a rota /api/data.
                    </div>
                </div>
            `;
        }
    }
}

function renderAlerts(alerts) {
    const container = document.getElementById("alertsList");
    if (!container) return;

    container.innerHTML = "";

    if (!alerts || alerts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>Nenhum alerta</h3>
                <p>Tudo limpo por enquanto.</p>
            </div>
        `;
        return;
    }

    alerts.forEach(alert => {
        if (typeof alert === "string") {
            container.innerHTML += `
                <div class="task-item">
                    <div class="task-header">
                        <span class="task-title">${alert}</span>
                        <span class="task-category médio">médio</span>
                    </div>
                </div>
            `;
            return;
        }

        container.innerHTML += `
            <div class="task-item">
                <div class="task-header">
                    <span class="task-title">${alert.title || "Alerta"}</span>
                    <span class="task-category ${alert.severity || "médio"}">${alert.severity || "médio"}</span>
                </div>
                <div class="task-description">
                    ${alert.ip ? `<strong>IP:</strong> ${alert.ip}<br>` : ""}
                    ${alert.details || ""}
                </div>
            </div>
        `;
    });
}

function renderLogs(events) {
    const container = document.getElementById("logsList");
    if (!container) return;

    container.innerHTML = "";

    if (!events || events.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>Nenhum evento</h3>
                <p>Nenhum log processado.</p>
            </div>
        `;
        return;
    }

    events.forEach(event => {
        container.innerHTML += `
            <div class="task-item">
                <div class="task-header">
                    <span class="task-title">${event.type || "evento"}</span>
                    <span class="task-category baixo">${event.ip || "-"}</span>
                </div>
                <div class="task-description">
                    ${event.user ? `<strong>Usuário:</strong> ${event.user}<br>` : ""}
                    <strong>Raw:</strong> ${event.raw || ""}
                </div>
            </div>
        `;
    });
}

function renderRules(rules) {
    const container = document.getElementById("rulesList");
    if (!container) return;

    container.innerHTML = `
        <div class="task-item">
            <div class="task-header">
                <span class="task-title">failed_login_threshold</span>
                <span class="task-category baixo">ativo</span>
            </div>
            <div class="task-description">
                Valor atual: <strong>${rules.failed_login_threshold}</strong>
            </div>
        </div>
    `;
}

function switchTab(tab) {
    const alertsSection = document.getElementById("alertsSection");
    const logsSection = document.getElementById("logsSection");
    const rulesSection = document.getElementById("rulesSection");
    const tabs = document.querySelectorAll(".tab");

    if (alertsSection) alertsSection.classList.add("hidden");
    if (logsSection) logsSection.classList.add("hidden");
    if (rulesSection) rulesSection.classList.add("hidden");

    tabs.forEach(btn => btn.classList.remove("active"));

    if (tab === "alerts") {
        if (alertsSection) alertsSection.classList.remove("hidden");
        if (tabs[0]) tabs[0].classList.add("active");
    }

    if (tab === "logs") {
        if (logsSection) logsSection.classList.remove("hidden");
        if (tabs[1]) tabs[1].classList.add("active");
    }

    if (tab === "rules") {
        if (rulesSection) rulesSection.classList.remove("hidden");
        if (tabs[2]) tabs[2].classList.add("active");
    }
}

loadData();