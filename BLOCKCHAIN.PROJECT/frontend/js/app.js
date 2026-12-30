(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Fictional Showcase Prototype Cards (interface labels only; no IP/ownership)
  // ---------------------------------------------------------------------------
  const PROTOTYPES = [
    {
      id: "PROTO-01",
      title: "AeroPulse Grid Monitor",
      track: "Energy Telemetry",
      summary:
        "A fictional classroom dashboard concept visualizing simulated solar inverter output and micro-grid load balancing across campus buildings.",
      tags: ["Mockup", "Clean Energy", "UI Label Only"],
      svg: `
        <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
              <stop stop-color="#22d3ee" stop-opacity="0.35"/>
              <stop offset="1" stop-color="#8b5cf6" stop-opacity="0.1"/>
            </linearGradient>
          </defs>
          <path d="M20 112H340" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>
          <path d="M20 75H340" stroke="rgba(148,163,184,0.14)" stroke-dasharray="4 4"/>
          <path d="M20 110 C70 96, 95 44, 145 58 C195 72, 220 26, 270 40 C305 50, 322 30, 340 24" stroke="#22d3ee" stroke-width="2.5" fill="none"/>
          <path d="M20 110 C70 96, 95 44, 145 58 C195 72, 220 26, 270 40 C305 50, 322 30, 340 24 V136 H20 Z" fill="url(#g1)"/>
          <circle cx="145" cy="58" r="5" fill="#8b5cf6" stroke="#22d3ee" stroke-width="2"/>
          <circle cx="270" cy="40" r="5" fill="#22d3ee" stroke="#090b10" stroke-width="2"/>
          <rect x="24" y="18" width="96" height="22" rx="6" fill="rgba(17,21,32,0.85)" stroke="rgba(34,211,238,0.35)"/>
          <text x="34" y="33" fill="#22d3ee" font-family="monospace" font-size="10">GRID-NODE 01</text>
        </svg>
      `
    },
    {
      id: "PROTO-02",
      title: "CivicLoop Waste Router",
      track: "Campus Sustainability",
      summary:
        "A conceptual route-planning prototype exploring simulated recycling pickup scheduling using synthetic bin fill-level readings.",
      tags: ["Mockup", "Routing", "UI Label Only"],
      svg: `
        <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="92" cy="76" r="42" stroke="rgba(139,92,246,0.38)" stroke-width="1.5" stroke-dasharray="6 4"/>
          <circle cx="210" cy="76" r="54" stroke="rgba(34,211,238,0.28)" stroke-width="1.5"/>
          <path d="M56 102 L116 54 L182 88 L244 44 L306 94" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="56" cy="102" r="6" fill="#22d3ee"/>
          <circle cx="116" cy="54" r="6" fill="#8b5cf6"/>
          <circle cx="182" cy="88" r="6" fill="#22d3ee"/>
          <circle cx="244" cy="44" r="6" fill="#8b5cf6"/>
          <circle cx="306" cy="94" r="6" fill="#34d399"/>
          <rect x="236" y="108" width="102" height="22" rx="6" fill="rgba(17,21,32,0.85)" stroke="rgba(139,92,246,0.4)"/>
          <text x="247" y="123" fill="#a78bfa" font-family="monospace" font-size="10">ROUTE-SIM 02</text>
        </svg>
      `
    },
    {
      id: "PROTO-03",
      title: "PulseNote Study Synth",
      track: "Accessibility Tooling",
      summary:
        "A fictional browser interface draft converting public lecture outlines into structured flashcard prompts for collaborative review.",
      tags: ["Mockup", "Accessibility", "UI Label Only"],
      svg: `
        <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="44" y="28" width="120" height="86" rx="10" fill="rgba(17,21,32,0.85)" stroke="rgba(139,92,246,0.45)"/>
          <rect x="60" y="46" width="68" height="7" rx="3" fill="#a78bfa"/>
          <rect x="60" y="62" width="88" height="5" rx="2.5" fill="rgba(148,163,184,0.35)"/>
          <rect x="60" y="74" width="76" height="5" rx="2.5" fill="rgba(148,163,184,0.28)"/>
          <rect x="60" y="86" width="54" height="5" rx="2.5" fill="#22d3ee"/>
          <rect x="196" y="38" width="120" height="84" rx="10" fill="rgba(17,21,32,0.85)" stroke="rgba(34,211,238,0.45)"/>
          <path d="M214 82 L228 62 L242 92 L256 54 L270 86 L284 70 L298 82" stroke="#22d3ee" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M164 72 H196" stroke="#22d3ee" stroke-width="2" stroke-dasharray="4 3"/>
        </svg>
      `
    }
  ];

  // Fallback standard ERC-20 ABI in case contract-config.json hasn't been populated yet
  const FALLBACK_ERC20_ABI = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function decimals() view returns (uint8)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address owner) view returns (uint256)",
    "function allowance(address owner, address spender) view returns (uint256)",
    "function transfer(address to, uint256 value) returns (bool)",
    "function approve(address spender, uint256 value) returns (bool)",
    "function transferFrom(address from, address to, uint256 value) returns (bool)",
    "event Transfer(address indexed from, address indexed to, uint256 value)",
    "event Approval(address indexed owner, address indexed spender, uint256 value)",
    "error ERC20InsufficientBalance(address sender, uint256 balance, uint256 needed)",
    "error ERC20InvalidSender(address sender)",
    "error ERC20InvalidReceiver(address receiver)",
    "error ERC20InsufficientAllowance(address spender, uint256 allowance, uint256 needed)",
    "error ERC20InvalidApprover(address approver)",
    "error ERC20InvalidSpender(address spender)"
  ];

  const SUPPORTED_NETWORKS = {
    31337: {
      chainId: 31337,
      chainIdHex: "0x7a69",
      name: "Hardhat Local",
      rpcUrls: ["http://127.0.0.1:8545"],
      nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
      explorerBaseUrl: ""
    },
    11155111: {
      chainId: 11155111,
      chainIdHex: "0xaa36a7",
      name: "Ethereum Sepolia",
      rpcUrls: ["https://rpc.sepolia.org"],
      nativeCurrency: { name: "SepoliaETH", symbol: "ETH", decimals: 18 },
      explorerBaseUrl: "https://sepolia.etherscan.io"
    }
  };

  const STORAGE_KEYS = {
    receipts: "irt_portal_receipts_v1",
    overrides: "irt_portal_contract_overrides_v1"
  };

  // ---------------------------------------------------------------------------
  // Application State
  // ---------------------------------------------------------------------------
  const state = {
    provider: null,
    signer: null,
    contract: null,
    address: null,
    chainId: null,
    contractAddress: null,
    contractValid: false,
    token: {
      name: "Innovation Reward Token",
      symbol: "IRT",
      decimals: 18,
      totalSupplyRaw: 1_000_000n * 10n ** 18n,
      userBalanceRaw: null
    },
    selectedPrototypeId: PROTOTYPES[0].id,
    pendingPreview: null,
    isBusy: false,
    receiptFilter: "all",
    receipts: loadReceipts(),
    overrides: loadOverrides(),
    listenersBound: false
  };

  const config = window.IRT_CONTRACT_CONFIG || { token: {}, networks: {}, abi: [] };

  // ---------------------------------------------------------------------------
  // DOM Helper
  // ---------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  function shortAddr(addr) {
    if (!addr || addr.length < 10) return addr || "—";
    return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
  }

  function formatIRT(raw, decimals = state.token.decimals) {
    try {
      const formatted = ethers.formatUnits(raw, decimals);
      const [intPart, fracPart] = formatted.split(".");
      const intPretty = Number(intPart).toLocaleString("en-US");
      if (!fracPart || /^0+$/.test(fracPart)) return intPretty;
      return `${intPretty}.${fracPart.replace(/0+$/, "").slice(0, 6)}`;
    } catch {
      return "—";
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadReceipts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.receipts);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveReceipts() {
    try {
      localStorage.setItem(STORAGE_KEYS.receipts, JSON.stringify(state.receipts.slice(0, 50)));
    } catch {
      // ignore quota issues
    }
  }

  function loadOverrides() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.overrides);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveOverrides() {
    try {
      localStorage.setItem(STORAGE_KEYS.overrides, JSON.stringify(state.overrides));
    } catch {
      // ignore
    }
  }

  function getActiveAbi() {
    return Array.isArray(config.abi) && config.abi.length > 0 ? config.abi : FALLBACK_ERC20_ABI;
  }

  function getNetworkInfo(chainId) {
    const idStr = String(chainId);
    return config.networks?.[idStr] || SUPPORTED_NETWORKS[chainId] || null;
  }

  function getConfiguredAddress(chainId) {
    const idStr = String(chainId);
    if (state.overrides[idStr]) return state.overrides[idStr];
    return config.networks?.[idStr]?.contractAddress || "";
  }

  function getExplorerBase(chainId) {
    const net = getNetworkInfo(chainId);
    return net?.explorerBaseUrl || SUPPORTED_NETWORKS[chainId]?.explorerBaseUrl || "";
  }

  // ---------------------------------------------------------------------------
  // Alert & Transaction Feedback UI
  // ---------------------------------------------------------------------------
  function showAlert(title, message, variant = "warn", showSwitch = false) {
    $("global-alert-title").textContent = title;
    $("global-alert-message").textContent = message;
    const el = $("global-alert");
    el.classList.remove("hidden", "alert-error", "alert-info");
    if (variant === "error") el.classList.add("alert-error");
    if (variant === "info") el.classList.add("alert-info");
    $("switch-local-btn").classList.toggle("hidden", !showSwitch);
    $("switch-sepolia-btn").classList.toggle("hidden", !showSwitch);
  }

  function hideAlert() {
    $("global-alert").classList.add("hidden");
  }

  function showTxFeedback(status, title, detail, metaItems = []) {
    const banner = $("tx-feedback");
    const badge = $("tx-state-badge");
    banner.classList.remove("hidden", "state-pending", "state-confirmed", "state-rejected");
    badge.classList.remove("badge-pending", "badge-confirmed", "badge-rejected");

    if (status === "pending") {
      banner.classList.add("state-pending");
      badge.classList.add("badge-pending");
      badge.textContent = "PENDING";
    } else if (status === "confirmed") {
      banner.classList.add("state-confirmed");
      badge.classList.add("badge-confirmed");
      badge.textContent = "CONFIRMED";
    } else {
      banner.classList.add("state-rejected");
      badge.classList.add("badge-rejected");
      badge.textContent = status.toUpperCase();
    }

    $("tx-feedback-title").textContent = title;
    $("tx-feedback-detail").textContent = detail;

    const metaEl = $("tx-feedback-meta");
    if (metaItems.length > 0) {
      metaEl.classList.remove("hidden");
      metaEl.innerHTML = metaItems
        .map(
          (item) =>
            `<div><span class="meta-label">${escapeHtml(item.label)}</span>${item.html}</div>`
        )
        .join("");
    } else {
      metaEl.classList.add("hidden");
      metaEl.innerHTML = "";
    }
  }

  function clearFieldError(id) {
    const el = $(id);
    if (!el) return;
    el.textContent = "";
    el.classList.add("hidden");
  }

  function setFieldError(id, msg) {
    const el = $(id);
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  // ---------------------------------------------------------------------------
  // Error Decoder (MetaMask & OpenZeppelin v5 custom errors)
  // ---------------------------------------------------------------------------
  function decodeError(err) {
    if (!err) return "Transaction failed due to an unknown error.";
    if (err.code === 4001 || err.code === "ACTION_REJECTED") {
      return "Request rejected in MetaMask. No transaction was broadcast.";
    }

    const rawData = err.data || err?.info?.error?.data || err?.error?.data;
    if (rawData && typeof rawData === "string" && rawData.startsWith("0x")) {
      try {
        const iface = new ethers.Interface(getActiveAbi());
        const parsed = iface.parseError(rawData);
        if (parsed) {
          switch (parsed.name) {
            case "ERC20InsufficientBalance": {
              const [, bal, needed] = parsed.args;
              return `Insufficient balance: wallet holds ${formatIRT(bal)} ${state.token.symbol}, needs ${formatIRT(needed)} ${state.token.symbol}.`;
            }
            case "ERC20InsufficientAllowance": {
              const [spender, allow, needed] = parsed.args;
              return `Exceeded allowance: spender ${shortAddr(spender)} only has ${formatIRT(allow)} ${state.token.symbol} approved, tried ${formatIRT(needed)} ${state.token.symbol}.`;
            }
            case "ERC20InvalidReceiver":
              return "Invalid receiver address (zero address is not allowed).";
            case "ERC20InvalidSpender":
              return "Invalid spender address (zero address is not allowed).";
            case "ERC20InvalidSender":
              return "Invalid sender address.";
            case "ERC20InvalidApprover":
              return "Invalid approver address.";
            default:
              return `Contract reverted with ${parsed.name}.`;
          }
        }
      } catch {
        // fallback below
      }
    }

    if (err.revert?.name === "ERC20InsufficientAllowance") {
      return "Exceeded allowance: delegated amount is higher than your approved allowance.";
    }
    if (err.revert?.name === "ERC20InsufficientBalance") {
      return "Insufficient balance: sender does not have enough IRT tokens.";
    }

    const msg = err.shortMessage || err.reason || err.message || "";
    if (/user rejected|denied transaction/i.test(msg)) {
      return "Request rejected in MetaMask. No transaction was broadcast.";
    }
    if (/insufficient allowance/i.test(msg)) {
      return "Exceeded allowance: delegated transfer exceeds approved cap.";
    }
    if (/insufficient balance|exceeds balance/i.test(msg)) {
      return "Insufficient balance: wallet does not hold enough IRT.";
    }
    if (/insufficient funds/i.test(msg)) {
      return "Insufficient test ETH to pay gas fees.";
    }
    if (/missing revert data|CALL_EXCEPTION/i.test(msg)) {
      return "Transaction reverted on-chain. Verify balance, allowance, and active contract deployment.";
    }
    return msg || "Operation failed.";
  }

  // ---------------------------------------------------------------------------
  // Validation Helpers
  // ---------------------------------------------------------------------------
  function ensureReadyForWrite(errorElId) {
    if (!window.ethereum) {
      setFieldError(errorElId, "MetaMask is not installed. Please install the MetaMask extension to sign transactions.");
      return false;
    }
    if (state.isBusy) {
      setFieldError(errorElId, "Another transaction is currently pending. Please wait for it to settle.");
      return false;
    }
    if (!state.address || !state.signer) {
      setFieldError(errorElId, "Connect your MetaMask wallet first.");
      return false;
    }
    if (!SUPPORTED_NETWORKS[state.chainId]) {
      setFieldError(
        errorElId,
        `Unsupported network (Chain ID ${state.chainId}). Switch to Hardhat Local (31337) or Ethereum Sepolia (11155111).`
      );
      return false;
    }
    if (!state.contract || !state.contractValid) {
      setFieldError(
        errorElId,
        "No deployed IRT contract found at the configured address on this network. Deploy the contract or update the address override."
      );
      return false;
    }
    return true;
  }

  function validateAddress(raw, label, allowZero = false) {
    const trimmed = (raw || "").trim();
    if (!trimmed) throw new Error(`${label} is required.`);
    if (!ethers.isAddress(trimmed)) throw new Error(`${label} is not a valid Ethereum address.`);
    const checksummed = ethers.getAddress(trimmed);
    if (!allowZero && checksummed === ethers.ZeroAddress) {
      throw new Error(`${label} cannot be the zero address (0x0000…0000).`);
    }
    return checksummed;
  }

  function validateAmount(raw, allowZero = false) {
    const trimmed = (raw || "").trim();
    if (!trimmed) throw new Error("Amount is required.");
    if (!/^\d+(\.\d+)?$/.test(trimmed)) {
      throw new Error("Amount must be a valid non-negative decimal number.");
    }
    const parts = trimmed.split(".");
    if (parts[1] && parts[1].length > state.token.decimals) {
      throw new Error(`Amount cannot have more than ${state.token.decimals} decimal places.`);
    }
    const parsed = ethers.parseUnits(trimmed, state.token.decimals);
    if (!allowZero && parsed <= 0n) {
      throw new Error("Amount must be greater than 0.");
    }
    return { text: trimmed, raw: parsed };
  }

  function setBusy(busy) {
    state.isBusy = busy;
    const buttons = [
      "preview-award-btn",
      "confirm-award-btn",
      "transfer-submit-btn",
      "approve-submit-btn",
      "revoke-btn",
      "tf-submit-btn"
    ];
    for (const id of buttons) {
      const btn = $(id);
      if (btn) btn.disabled = busy;
    }
  }

  // ---------------------------------------------------------------------------
  // Prototype Showcase Rendering
  // ---------------------------------------------------------------------------
  function renderPrototypes() {
    const grid = $("prototype-grid");
    const select = $("award-prototype");

    grid.innerHTML = PROTOTYPES.map(
      (p) => `
      <article class="proto-card ${p.id === state.selectedPrototypeId ? "selected" : ""}" data-proto-id="${p.id}">
        <div class="proto-art">${p.svg}</div>
        <div class="proto-body">
          <div class="proto-meta-row">
            <span class="proto-id">${escapeHtml(p.id)}</span>
            <span class="badge badge-violet">${escapeHtml(p.track)}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.summary)}</p>
          <div class="proto-tags">
            ${p.tags.map((t) => `<span class="proto-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <button type="button" class="btn ${p.id === state.selectedPrototypeId ? "btn-primary" : "btn-outline"} btn-sm select-proto-btn" data-proto-id="${p.id}">
            ${p.id === state.selectedPrototypeId ? "Selected for Award ✓" : "Select for Credit Award →"}
          </button>
        </div>
      </article>`
    ).join("");

    select.innerHTML = PROTOTYPES.map(
      (p) =>
        `<option value="${p.id}" ${p.id === state.selectedPrototypeId ? "selected" : ""}>${escapeHtml(p.id)} — ${escapeHtml(p.title)} (${escapeHtml(p.track)})</option>`
    ).join("");

    grid.querySelectorAll(".select-proto-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedPrototypeId = btn.dataset.protoId;
        renderPrototypes();
        clearAwardPreview();
        document.getElementById("award")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Receipts Rendering
  // ---------------------------------------------------------------------------
  function addReceipt(entry) {
    state.receipts.unshift({
      id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
      timestamp: new Date().toISOString(),
      ...entry
    });
    saveReceipts();
    renderReceipts();
  }

  function renderReceipts() {
    $("receipt-count").textContent = String(state.receipts.length);
    const container = $("receipts-container");

    const filtered = state.receipts.filter((r) => {
      if (state.receiptFilter === "all") return true;
      if (state.receiptFilter === "award") return r.category === "award";
      if (state.receiptFilter === "transfer") return r.category === "transfer";
      if (state.receiptFilter === "approval") return r.category === "approval";
      if (state.receiptFilter === "failed") {
        return r.status === "rejected" || r.status === "cancelled";
      }
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="glass-panel empty-state">
          <div class="empty-icon" aria-hidden="true">◎</div>
          <p>No receipts match this view yet. Execute a transfer, approval, prototype award, or cancel a preview to capture verifiable evidence here.</p>
        </div>`;
      return;
    }

    container.innerHTML = filtered
      .map((r) => {
        const badgeCls =
          r.status === "confirmed"
            ? "badge-confirmed"
            : r.status === "cancelled"
            ? "badge-cancelled"
            : "badge-rejected";
        const explorerBase = getExplorerBase(r.chainId);
        const hashHtml = r.txHash
          ? explorerBase
            ? `<a href="${explorerBase}/tx/${encodeURIComponent(r.txHash)}" target="_blank" rel="noopener noreferrer" class="mono">${shortAddr(r.txHash)} ↗</a>`
            : `<span class="mono">${shortAddr(r.txHash)}</span><button type="button" class="copy-hash-btn" data-hash="${escapeHtml(r.txHash)}" title="Copy full transaction hash">Copy</button>`
          : `<span class="mono">None (not broadcast)</span>`;

        const timeStr = new Date(r.timestamp).toLocaleString();
        return `
        <article class="receipt-card status-${escapeHtml(r.status)}">
          <div class="receipt-head">
            <div class="receipt-title-group">
              <span class="badge ${badgeCls}">${escapeHtml(r.status)}</span>
              <strong>${escapeHtml(r.title)}</strong>
              ${r.prototypeLabel ? `<span class="badge badge-violet">${escapeHtml(r.prototypeLabel)}</span>` : ""}
            </div>
            <span class="receipt-time">${escapeHtml(timeStr)}</span>
          </div>
          <p class="receipt-summary">${escapeHtml(r.summary || "")}</p>
          <div class="receipt-grid">
            <div><span class="meta-label">Tx Hash</span><span class="val">${hashHtml}</span></div>
            <div><span class="meta-label">Network</span><span class="val">${escapeHtml(r.networkName || `Chain ${r.chainId || "—"}`)}</span></div>
            <div><span class="meta-label">Block</span><span class="val mono">${r.blockNumber ?? "—"}</span></div>
            <div><span class="meta-label">Gas Est / Used</span><span class="val mono">${r.gasEstimate || "—"} / ${r.gasUsed || "—"}</span></div>
            <div><span class="meta-label">Actual Fee</span><span class="val mono">${r.actualFee ? `${escapeHtml(r.actualFee)} ETH` : "—"}</span></div>
            <div><span class="meta-label">Before → After</span><span class="val mono">${escapeHtml(r.delta || "—")}</span></div>
          </div>
        </article>`;
      })
      .join("");

    container.querySelectorAll(".copy-hash-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.hash);
          btn.textContent = "Copied!";
          setTimeout(() => (btn.textContent = "Copy"), 1500);
        } catch {
          btn.textContent = "Copy failed";
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Wallet Connection & On-Chain State Refresh
  // ---------------------------------------------------------------------------
  function updateHeaderUI() {
    const netBadge = $("network-badge");
    const netLabel = $("network-label");
    netBadge.classList.remove("network-ok", "network-warn", "network-error", "network-disconnected");

    if (!state.address) {
      netBadge.classList.add("network-disconnected");
      netLabel.textContent = "Not connected";
      $("connect-btn").textContent = "Connect MetaMask";
      $("connect-btn").classList.remove("hidden");
      $("disconnect-btn").classList.add("hidden");
      $("refresh-state-btn").disabled = true;
      $("indicator-status").textContent = "Offline";
      $("indicator-status").className = "badge badge-muted";
      $("hero-address").textContent = "Not connected";
      $("hero-balance").textContent = "—";
      $("hero-balance-bar").style.width = "0%";
      return;
    }

    $("connect-btn").textContent = shortAddr(state.address);
    $("disconnect-btn").classList.remove("hidden");
    $("refresh-state-btn").disabled = false;
    $("hero-address").textContent = shortAddr(state.address);
    $("hero-address").title = state.address;

    const net = SUPPORTED_NETWORKS[state.chainId];
    if (!net) {
      netBadge.classList.add("network-error");
      netLabel.textContent = `Wrong Net (${state.chainId})`;
      $("indicator-status").textContent = "Wrong Network";
      $("indicator-status").className = "badge badge-rejected";
    } else if (!state.contractValid) {
      netBadge.classList.add("network-warn");
      netLabel.textContent = `${net.name} • No Contract`;
      $("indicator-status").textContent = "Check Config";
      $("indicator-status").className = "badge badge-pending";
    } else {
      netBadge.classList.add("network-ok");
      netLabel.textContent = net.name;
      $("indicator-status").textContent = "Live On-Chain";
      $("indicator-status").className = "badge badge-ok";
    }
  }

  function clearContractMetadataUI(statusLabel = "Unconfigured") {
    $("meta-name").textContent = "—";
    $("meta-symbol").textContent = "—";
    $("meta-supply").textContent = "—";
    $("meta-decimals").textContent = "—";
    $("hero-contract").textContent = state.contractAddress ? shortAddr(state.contractAddress) : "Unconfigured";
    $("hero-contract").title = state.contractAddress || "";
    $("active-contract-addr").textContent = state.contractAddress || "Not set";
    $("active-chain-id").textContent = state.chainId ? String(state.chainId) : "—";
    $("contract-code-status").textContent = statusLabel;
    $("contract-code-status").className = "badge badge-muted";
    $("active-explorer-link").textContent = "—";
  }

  async function refreshOnChainState() {
    updateHeaderUI();

    if (!state.provider || !state.chainId) {
      clearContractMetadataUI("Offline");
      return;
    }

    state.contractAddress = getConfiguredAddress(state.chainId);
    $("active-chain-id").textContent = String(state.chainId);
    $("active-contract-addr").textContent = state.contractAddress || "Not configured";
    $("hero-contract").textContent = state.contractAddress ? shortAddr(state.contractAddress) : "Unconfigured";
    $("hero-contract").title = state.contractAddress || "";
    $("override-contract-input").value = state.overrides[String(state.chainId)] || "";

    const explorerBase = getExplorerBase(state.chainId);
    if (explorerBase && state.contractAddress) {
      $("active-explorer-link").innerHTML = `<a href="${explorerBase}/address/${encodeURIComponent(state.contractAddress)}" target="_blank" rel="noopener noreferrer">View on Etherscan ↗</a>`;
    } else {
      $("active-explorer-link").textContent = state.chainId === 31337 ? "Local node (no public explorer)" : "—";
    }

    if (!SUPPORTED_NETWORKS[state.chainId]) {
      state.contract = null;
      state.contractValid = false;
      clearContractMetadataUI("Wrong Network");
      showAlert(
        "Unsupported Network Detected",
        `MetaMask is connected to Chain ID ${state.chainId}. Switch to Hardhat Local (31337) or Ethereum Sepolia (11155111) to interact with IRT.`,
        "error",
        true
      );
      updateHeaderUI();
      return;
    }

    if (!state.contractAddress || !ethers.isAddress(state.contractAddress)) {
      state.contract = null;
      state.contractValid = false;
      clearContractMetadataUI("Missing Address");
      showAlert(
        "Contract Not Configured for This Network",
        `No contract address is configured for ${SUPPORTED_NETWORKS[state.chainId].name} (${state.chainId}). Run the deploy script or paste an address in Wallet → Override.`,
        "warn",
        false
      );
      updateHeaderUI();
      return;
    }

    try {
      const code = await state.provider.getCode(state.contractAddress);
      if (!code || code === "0x") {
        state.contract = null;
        state.contractValid = false;
        clearContractMetadataUI("Stale / No Code");
        $("contract-code-status").className = "badge badge-rejected";
        showAlert(
          "Stale Contract Configuration Detected",
          `No bytecode exists at ${state.contractAddress} on Chain ID ${state.chainId}. If you restarted your local Hardhat node, re-run: npm run deploy:local, then refresh this page.`,
          "error",
          false
        );
        updateHeaderUI();
        return;
      }

      const contract = new ethers.Contract(state.contractAddress, getActiveAbi(), state.signer || state.provider);
      const [name, symbol, decimals, totalSupply, balance] = await Promise.all([
        contract.name(),
        contract.symbol(),
        contract.decimals(),
        contract.totalSupply(),
        state.address ? contract.balanceOf(state.address) : Promise.resolve(0n)
      ]);

      state.contract = contract;
      state.contractValid = true;
      state.token = {
        name,
        symbol,
        decimals: Number(decimals),
        totalSupplyRaw: totalSupply,
        userBalanceRaw: state.address ? balance : null
      };

      $("meta-name").textContent = name;
      $("meta-symbol").textContent = symbol;
      $("meta-supply").textContent = `${formatIRT(totalSupply, Number(decimals))} ${symbol}`;
      $("meta-decimals").textContent = String(decimals);
      $("hero-symbol").textContent = symbol;
      $("hero-supply").textContent = `${formatIRT(totalSupply, Number(decimals))} ${symbol}`;
      $("contract-code-status").textContent = "Verified Code";
      $("contract-code-status").className = "badge badge-ok";

      if (state.address) {
        $("hero-balance").textContent = formatIRT(balance, Number(decimals));
        const pct = totalSupply > 0n ? Number((balance * 10000n) / totalSupply) / 100 : 0;
        $("hero-balance-bar").style.width = `${Math.min(100, Math.max(balance > 0n ? 2 : 0, pct))}%`;
      }

      hideAlert();
      updateHeaderUI();
    } catch (err) {
      state.contract = null;
      state.contractValid = false;
      clearContractMetadataUI("Read Error");
      $("contract-code-status").className = "badge badge-rejected";
      showAlert(
        "Unable to Read Contract",
        `Failed to query ${state.contractAddress} on Chain ID ${state.chainId}: ${decodeError(err)}`,
        "error",
        false
      );
      updateHeaderUI();
    }
  }

  function bindEthereumEvents() {
    if (!window.ethereum || state.listenersBound) return;
    state.listenersBound = true;

    window.ethereum.on("accountsChanged", async (accounts) => {
      clearAwardPreview();
      if (!accounts || accounts.length === 0) {
        disconnectWallet();
        showAlert("Wallet Disconnected", "No MetaMask account is connected to this site.", "info");
        return;
      }
      state.provider = new ethers.BrowserProvider(window.ethereum);
      state.signer = await state.provider.getSigner();
      state.address = ethers.getAddress(accounts[0]);
      await refreshOnChainState();
      showAlert("Account Changed", `Switched active wallet to ${shortAddr(state.address)}. Balances refreshed.`, "info");
    });

    window.ethereum.on("chainChanged", async () => {
      clearAwardPreview();
      if (!state.address) return;
      state.provider = new ethers.BrowserProvider(window.ethereum);
      const net = await state.provider.getNetwork();
      state.chainId = Number(net.chainId);
      state.signer = await state.provider.getSigner();
      await refreshOnChainState();
    });
  }

  async function connectWallet() {
    if (!window.ethereum) {
      showAlert(
        "MetaMask Not Found",
        "Install the MetaMask browser extension to connect a testnet wallet and sign IRT transactions.",
        "error"
      );
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      if (!accounts || accounts.length === 0) return;

      const net = await provider.getNetwork();
      state.provider = provider;
      state.signer = await provider.getSigner();
      state.address = ethers.getAddress(accounts[0]);
      state.chainId = Number(net.chainId);

      bindEthereumEvents();
      await refreshOnChainState();
    } catch (err) {
      showAlert("Connection Failed", decodeError(err), "error");
    }
  }

  function disconnectWallet() {
    state.provider = null;
    state.signer = null;
    state.contract = null;
    state.address = null;
    state.chainId = null;
    state.contractValid = false;
    state.token.userBalanceRaw = null;
    clearAwardPreview();
    hideAlert();
    updateHeaderUI();
    clearContractMetadataUI("Offline");
  }

  async function switchNetwork(targetChainId) {
    if (!window.ethereum) {
      showAlert("MetaMask Not Found", "Install MetaMask to switch networks.", "error");
      return;
    }
    const target = SUPPORTED_NETWORKS[targetChainId];
    if (!target) return;

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: target.chainIdHex }]
      });
    } catch (err) {
      if (err.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: target.chainIdHex,
                chainName: target.name,
                rpcUrls: target.rpcUrls,
                nativeCurrency: target.nativeCurrency,
                blockExplorerUrls: target.explorerBaseUrl ? [target.explorerBaseUrl] : []
              }
            ]
          });
        } catch (addErr) {
          showAlert("Could Not Add Network", decodeError(addErr), "error");
        }
      } else {
        showAlert("Network Switch Cancelled", decodeError(err), "warn");
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Award Preview & Confirmation Workflow (Group-Specific Feature)
  // ---------------------------------------------------------------------------
  function clearAwardPreview() {
    state.pendingPreview = null;
    $("award-preview-empty").classList.remove("hidden");
    $("award-preview-content").classList.add("hidden");
    $("preview-status-badge").textContent = "Awaiting Input";
    $("preview-status-badge").className = "badge badge-muted";
  }

  async function handlePreviewAward(event) {
    event.preventDefault();
    clearFieldError("award-form-error");
    if (!ensureReadyForWrite("award-form-error")) return;

    try {
      const proto = PROTOTYPES.find((p) => p.id === $("award-prototype").value) || PROTOTYPES[0];
      const mode = $("award-mode").value;
      const to = validateAddress($("award-recipient").value, "Recipient address");
      const { text: amountText, raw: amountRaw } = validateAmount($("award-amount").value);

      let from = state.address;
      let allowanceRaw = null;
      let gasEstimate = null;

      if (mode === "delegated") {
        from = validateAddress($("award-owner").value, "Owner / Treasury address");
        const [ownerBal, allow] = await Promise.all([
          state.contract.balanceOf(from),
          state.contract.allowance(from, state.address)
        ]);
        allowanceRaw = allow;
        if (allow < amountRaw) {
          throw new Error(
            `Exceeded allowance: wallet ${shortAddr(from)} only approved ${formatIRT(allow)} ${state.token.symbol} for you.`
          );
        }
        if (ownerBal < amountRaw) {
          throw new Error(
            `Insufficient owner balance: ${shortAddr(from)} holds ${formatIRT(ownerBal)} ${state.token.symbol}.`
          );
        }
        gasEstimate = await state.contract.transferFrom.estimateGas(from, to, amountRaw);
      } else {
        const senderBal = await state.contract.balanceOf(state.address);
        if (senderBal < amountRaw) {
          throw new Error(
            `Insufficient balance: your wallet holds ${formatIRT(senderBal)} ${state.token.symbol}.`
          );
        }
        gasEstimate = await state.contract.transfer.estimateGas(to, amountRaw);
      }

      const recipientBefore = await state.contract.balanceOf(to);
      const recipientAfter = recipientBefore + amountRaw;

      state.pendingPreview = {
        proto,
        mode,
        from,
        to,
        amountText,
        amountRaw,
        recipientBefore,
        recipientAfter,
        allowanceBefore: allowanceRaw,
        gasEstimate
      };

      $("prev-proto-name").textContent = `${proto.id} — ${proto.title}`;
      $("prev-proto-track").textContent = proto.track;
      $("prev-method").textContent = mode === "delegated" ? "transferFrom(from, to, amount)" : "transfer(to, amount)";
      $("prev-from").textContent = shortAddr(from);
      $("prev-from").title = from;
      $("prev-to").textContent = shortAddr(to);
      $("prev-to").title = to;
      $("prev-amount").textContent = `${amountText} ${state.token.symbol}`;
      $("prev-bal-before").textContent = `${formatIRT(recipientBefore)} ${state.token.symbol}`;
      $("prev-bal-after").textContent = `${formatIRT(recipientAfter)} ${state.token.symbol}`;
      $("prev-gas").textContent = `${gasEstimate.toString()} units`;

      if (mode === "delegated" && allowanceRaw !== null) {
        $("prev-allowance-row").classList.remove("hidden");
        $("prev-allowance").textContent = `${formatIRT(allowanceRaw - amountRaw)} ${state.token.symbol}`;
      } else {
        $("prev-allowance-row").classList.add("hidden");
      }

      $("award-preview-empty").classList.add("hidden");
      $("award-preview-content").classList.remove("hidden");
      $("preview-status-badge").textContent = "Ready to Sign";
      $("preview-status-badge").className = "badge badge-cyan";
    } catch (err) {
      clearAwardPreview();
      setFieldError("award-form-error", decodeError(err));
    }
  }

  async function handleConfirmAward() {
    clearFieldError("award-form-error");
    if (!state.pendingPreview) return;
    if (!ensureReadyForWrite("award-form-error")) return;

    const p = state.pendingPreview;
    const label = `${p.proto.id}: ${p.proto.title}`;
    const networkName = SUPPORTED_NETWORKS[state.chainId]?.name || `Chain ${state.chainId}`;

    await executeWriteTransaction({
      category: "award",
      title: `Prototype Award (${p.amountText} ${state.token.symbol})`,
      prototypeLabel: label,
      errorElId: "award-form-error",
      estimateGasFn: () => Promise.resolve(p.gasEstimate),
      sendFn: () =>
        p.mode === "delegated"
          ? state.contract.transferFrom(p.from, p.to, p.amountRaw)
          : state.contract.transfer(p.to, p.amountRaw),
      describeDelta: async () => {
        const afterBal = await state.contract.balanceOf(p.to);
        return `Recipient ${formatIRT(p.recipientBefore)} → ${formatIRT(afterBal)} ${state.token.symbol}`;
      },
      summary: `Awarded ${p.amountText} ${state.token.symbol} to ${shortAddr(p.to)} for prototype "${p.proto.title}" (UI label only).`,
      networkName,
      onSuccess: () => clearAwardPreview()
    });
  }

  function handleCancelAward() {
    if (!state.pendingPreview) return;
    const p = state.pendingPreview;
    const networkName = SUPPORTED_NETWORKS[state.chainId]?.name || `Chain ${state.chainId || "—"}`;

    addReceipt({
      category: "award",
      status: "cancelled",
      title: `Cancelled Award (${p.amountText} ${state.token.symbol})`,
      prototypeLabel: `${p.proto.id}: ${p.proto.title}`,
      chainId: state.chainId,
      networkName,
      txHash: null,
      blockNumber: null,
      gasEstimate: p.gasEstimate?.toString(),
      gasUsed: "0",
      actualFee: "0",
      delta: `Unchanged (${formatIRT(p.recipientBefore)} ${state.token.symbol})`,
      summary: `Preview cancelled before wallet signature. No transaction sent for "${p.proto.title}".`
    });

    showTxFeedback(
      "cancelled",
      "Prototype Award Cancelled",
      `Award preview for "${p.proto.title}" was cancelled. Zero transactions were broadcast and balances remain unchanged.`
    );
    clearAwardPreview();
  }

  // ---------------------------------------------------------------------------
  // Shared Write Transaction Executor (pending -> confirmed / rejected)
  // ---------------------------------------------------------------------------
  async function executeWriteTransaction({
    category,
    title,
    prototypeLabel = "",
    errorElId,
    estimateGasFn,
    sendFn,
    describeDelta,
    summary,
    networkName,
    onSuccess
  }) {
    setBusy(true);
    clearFieldError(errorElId);
    let gasEstimateStr = "—";

    try {
      try {
        const est = await estimateGasFn();
        gasEstimateStr = est.toString();
      } catch (estErr) {
        throw estErr; // surface exact revert reason before prompting wallet if obvious
      }

      showTxFeedback("pending", `Waiting for MetaMask…`, `${title} — confirm or reject inside your wallet.`);
      const tx = await sendFn();

      const explorerBase = getExplorerBase(state.chainId);
      const pendingHashHtml = explorerBase
        ? `<a href="${explorerBase}/tx/${encodeURIComponent(tx.hash)}" target="_blank" rel="noopener noreferrer" class="mono">${shortAddr(tx.hash)} ↗</a>`
        : `<span class="mono">${escapeHtml(shortAddr(tx.hash))}</span>`;

      showTxFeedback("pending", "Transaction Submitted", `Confirming on ${networkName}…`, [
        { label: "Tx Hash", html: pendingHashHtml },
        { label: "Gas Estimate", html: `<span class="mono">${escapeHtml(gasEstimateStr)}</span>` }
      ]);

      const receipt = await tx.wait();
      const gasPrice = receipt.gasPrice ?? 0n;
      const actualFeeEth = ethers.formatEther(receipt.gasUsed * gasPrice);
      const deltaStr = await describeDelta();

      await refreshOnChainState();

      const hashHtml = explorerBase
        ? `<a href="${explorerBase}/tx/${encodeURIComponent(tx.hash)}" target="_blank" rel="noopener noreferrer" class="mono">${shortAddr(tx.hash)} ↗</a>`
        : `<span class="mono">${escapeHtml(tx.hash)}</span>`;

      showTxFeedback("confirmed", `${title} Confirmed`, summary, [
        { label: "Tx Hash", html: hashHtml },
        { label: "Block", html: `<span class="mono">${receipt.blockNumber}</span>` },
        { label: "Gas Used", html: `<span class="mono">${receipt.gasUsed.toString()}</span>` },
        { label: "Actual Fee", html: `<span class="mono">${escapeHtml(actualFeeEth)} ETH</span>` },
        { label: "State Delta", html: `<span class="mono">${escapeHtml(deltaStr)}</span>` }
      ]);

      addReceipt({
        category,
        status: "confirmed",
        title,
        prototypeLabel,
        chainId: state.chainId,
        networkName,
        txHash: tx.hash,
        blockNumber: receipt.blockNumber,
        gasEstimate: gasEstimateStr,
        gasUsed: receipt.gasUsed.toString(),
        actualFee: actualFeeEth,
        delta: deltaStr,
        summary
      });

      if (onSuccess) onSuccess();
    } catch (err) {
      const reason = decodeError(err);
      setFieldError(errorElId, reason);
      showTxFeedback("rejected", `${title} Failed`, reason);

      addReceipt({
        category,
        status: "rejected",
        title,
        prototypeLabel,
        chainId: state.chainId,
        networkName,
        txHash: null,
        blockNumber: null,
        gasEstimate: gasEstimateStr,
        gasUsed: "0",
        actualFee: "0",
        delta: "State unchanged",
        summary: reason
      });
    } finally {
      setBusy(false);
    }
  }

  // ---------------------------------------------------------------------------
  // Token Actions: Transfer, Lookup Balance, Approve, Revoke, Lookup Allowance, TransferFrom
  // ---------------------------------------------------------------------------
  async function handleDirectTransfer(event) {
    event.preventDefault();
    clearFieldError("transfer-error");
    if (!ensureReadyForWrite("transfer-error")) return;

    try {
      const to = validateAddress($("transfer-to").value, "Destination address");
      const { text: amountText, raw: amountRaw } = validateAmount($("transfer-amount").value);
      const [senderBefore, recipBefore] = await Promise.all([
        state.contract.balanceOf(state.address),
        state.contract.balanceOf(to)
      ]);
      if (senderBefore < amountRaw) {
        throw new Error(
          `Insufficient balance: your wallet holds ${formatIRT(senderBefore)} ${state.token.symbol}, tried ${amountText} ${state.token.symbol}.`
        );
      }

      const networkName = SUPPORTED_NETWORKS[state.chainId]?.name || `Chain ${state.chainId}`;
      await executeWriteTransaction({
        category: "transfer",
        title: `Direct Transfer (${amountText} ${state.token.symbol})`,
        errorElId: "transfer-error",
        estimateGasFn: () => state.contract.transfer.estimateGas(to, amountRaw),
        sendFn: () => state.contract.transfer(to, amountRaw),
        describeDelta: async () => {
          const [sAfter, rAfter] = await Promise.all([
            state.contract.balanceOf(state.address),
            state.contract.balanceOf(to)
          ]);
          return `You ${formatIRT(senderBefore)}→${formatIRT(sAfter)} | To ${formatIRT(recipBefore)}→${formatIRT(rAfter)}`;
        },
        summary: `Transferred ${amountText} ${state.token.symbol} from ${shortAddr(state.address)} to ${shortAddr(to)}.`,
        networkName,
        onSuccess: () => {
          $("transfer-amount").value = "";
        }
      });
    } catch (err) {
      setFieldError("transfer-error", decodeError(err));
    }
  }

  async function handleLookupBalance(event) {
    event.preventDefault();
    clearFieldError("lookup-balance-error");
    if (!state.contract || !state.contractValid) {
      setFieldError("lookup-balance-error", "Connect to a network with a deployed IRT contract first.");
      return;
    }

    try {
      const addr = validateAddress($("lookup-address").value, "Wallet address");
      const bal = await state.contract.balanceOf(addr);
      $("lookup-balance-result").textContent = `${formatIRT(bal)} ${state.token.symbol}`;
    } catch (err) {
      setFieldError("lookup-balance-error", decodeError(err));
    }
  }

  async function handleApprove(event) {
    event.preventDefault();
    clearFieldError("approve-error");
    if (!ensureReadyForWrite("approve-error")) return;

    try {
      const spender = validateAddress($("approve-spender").value, "Reviewer / spender address");
      const { text: amountText, raw: amountRaw } = validateAmount($("approve-amount").value, true);
      const beforeAllow = await state.contract.allowance(state.address, spender);
      const networkName = SUPPORTED_NETWORKS[state.chainId]?.name || `Chain ${state.chainId}`;

      await executeWriteTransaction({
        category: "approval",
        title: amountRaw === 0n ? "Revoke Reviewer Allowance" : `Approve Allowance (${amountText} ${state.token.symbol})`,
        errorElId: "approve-error",
        estimateGasFn: () => state.contract.approve.estimateGas(spender, amountRaw),
        sendFn: () => state.contract.approve(spender, amountRaw),
        describeDelta: async () => {
          const afterAllow = await state.contract.allowance(state.address, spender);
          return `Allowance ${formatIRT(beforeAllow)} → ${formatIRT(afterAllow)} ${state.token.symbol}`;
        },
        summary:
          amountRaw === 0n
            ? `Revoked spending permission for ${shortAddr(spender)} (allowance set to 0).`
            : `Approved ${shortAddr(spender)} to spend up to ${amountText} ${state.token.symbol} on your behalf.`,
        networkName
      });
    } catch (err) {
      setFieldError("approve-error", decodeError(err));
    }
  }

  async function handleRevoke() {
    clearFieldError("approve-error");
    if (!ensureReadyForWrite("approve-error")) return;
    $("approve-amount").value = "0";
    await handleApprove({ preventDefault: () => {} });
  }

  async function handleAllowanceLookup(event) {
    event.preventDefault();
    clearFieldError("allow-lookup-error");
    if (!state.contract || !state.contractValid) {
      setFieldError("allow-lookup-error", "Connect to a network with a deployed IRT contract first.");
      return;
    }

    try {
      const owner = validateAddress($("allow-owner").value, "Owner address");
      const spender = validateAddress($("allow-spender").value, "Spender address");
      const allow = await state.contract.allowance(owner, spender);
      $("allow-lookup-result").textContent = `${formatIRT(allow)} ${state.token.symbol}`;
    } catch (err) {
      setFieldError("allow-lookup-error", decodeError(err));
    }
  }

  async function handleTransferFrom(event) {
    event.preventDefault();
    clearFieldError("tf-error");
    if (!ensureReadyForWrite("tf-error")) return;

    try {
      const from = validateAddress($("tf-from").value, "Owner (Treasury) address");
      const to = validateAddress($("tf-to").value, "Recipient address");
      const { text: amountText, raw: amountRaw } = validateAmount($("tf-amount").value);

      const [allowBefore, ownerBalBefore, recipBalBefore] = await Promise.all([
        state.contract.allowance(from, state.address),
        state.contract.balanceOf(from),
        state.contract.balanceOf(to)
      ]);

      const networkName = SUPPORTED_NETWORKS[state.chainId]?.name || `Chain ${state.chainId}`;
      await executeWriteTransaction({
        category: "transfer",
        title: `Delegated Transfer (${amountText} ${state.token.symbol})`,
        errorElId: "tf-error",
        estimateGasFn: () => state.contract.transferFrom.estimateGas(from, to, amountRaw),
        sendFn: () => state.contract.transferFrom(from, to, amountRaw),
        describeDelta: async () => {
          const [allowAfter, recipAfter] = await Promise.all([
            state.contract.allowance(from, state.address),
            state.contract.balanceOf(to)
          ]);
          return `Allow ${formatIRT(allowBefore)}→${formatIRT(allowAfter)} | To ${formatIRT(recipBalBefore)}→${formatIRT(recipAfter)}`;
        },
        summary: `Reviewer ${shortAddr(state.address)} sent ${amountText} ${state.token.symbol} from ${shortAddr(from)} to ${shortAddr(to)}. (Owner had ${formatIRT(ownerBalBefore)} IRT.)`,
        networkName
      });
    } catch (err) {
      setFieldError("tf-error", decodeError(err));
    }
  }

  // ---------------------------------------------------------------------------
  // Event Wiring & Init
  // ---------------------------------------------------------------------------
  function initEvents() {
    $("connect-btn").addEventListener("click", connectWallet);
    $("disconnect-btn").addEventListener("click", disconnectWallet);
    $("refresh-state-btn").addEventListener("click", refreshOnChainState);
    $("dismiss-alert-btn").addEventListener("click", hideAlert);
    $("tx-feedback-close").addEventListener("click", () => $("tx-feedback").classList.add("hidden"));
    $("switch-local-btn").addEventListener("click", () => switchNetwork(31337));
    $("switch-sepolia-btn").addEventListener("click", () => switchNetwork(11155111));
    $("network-badge").addEventListener("click", () => {
      if (!state.address) connectWallet();
      else document.getElementById("wallet")?.scrollIntoView({ behavior: "smooth" });
    });

    // Prototype selection sync
    $("award-prototype").addEventListener("change", (e) => {
      state.selectedPrototypeId = e.target.value;
      renderPrototypes();
      clearAwardPreview();
    });

    $("award-mode").addEventListener("change", (e) => {
      $("award-owner-group").classList.toggle("hidden", e.target.value !== "delegated");
      clearAwardPreview();
    });

    // Forms
    $("award-form").addEventListener("submit", handlePreviewAward);
    $("reset-award-btn").addEventListener("click", () => {
      $("award-form").reset();
      $("award-amount").value = "10";
      $("award-owner-group").classList.add("hidden");
      clearFieldError("award-form-error");
      clearAwardPreview();
    });
    $("confirm-award-btn").addEventListener("click", handleConfirmAward);
    $("cancel-award-btn").addEventListener("click", handleCancelAward);

    $("transfer-form").addEventListener("submit", handleDirectTransfer);
    $("lookup-balance-form").addEventListener("submit", handleLookupBalance);
    $("approve-form").addEventListener("submit", handleApprove);
    $("revoke-btn").addEventListener("click", handleRevoke);
    $("allowance-lookup-form").addEventListener("submit", handleAllowanceLookup);
    $("transfer-from-form").addEventListener("submit", handleTransferFrom);

    // Override contract address controls
    $("apply-override-btn").addEventListener("click", async () => {
      if (!state.chainId) {
        showAlert("Connect Wallet First", "Connect MetaMask before applying a per-network address override.", "warn");
        return;
      }
      try {
        const addr = validateAddress($("override-contract-input").value, "Contract override address");
        state.overrides[String(state.chainId)] = addr;
        saveOverrides();
        await refreshOnChainState();
      } catch (err) {
        showAlert("Invalid Override Address", decodeError(err), "error");
      }
    });

    $("clear-override-btn").addEventListener("click", async () => {
      if (state.chainId) {
        delete state.overrides[String(state.chainId)];
        saveOverrides();
        await refreshOnChainState();
      }
    });

    // Preset & fill-self buttons
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.dataset.target);
        if (target) target.value = btn.dataset.val;
      });
    });

    document.querySelectorAll(".fill-self-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.address) {
          showAlert("Wallet Not Connected", "Connect MetaMask first to fill your public address.", "info");
          return;
        }
        const target = $(btn.dataset.target);
        if (target) target.value = state.address;
      });
    });

    // Receipt filters
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.receiptFilter = btn.dataset.filter;
        renderReceipts();
      });
    });

    $("clear-receipts-btn").addEventListener("click", () => {
      state.receipts = [];
      saveReceipts();
      renderReceipts();
    });

    // Smooth active nav highlighting
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = ["showcase", "award", "wallet", "allowance", "receipts"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      });
    });

    if ("IntersectionObserver" in window && sections.length > 0) {
      const obs = new IntersectionObserver(
        (entries) => {
          const visible = entries.find((e) => e.isIntersecting);
          if (!visible) return;
          navLinks.forEach((l) =>
            l.classList.toggle("active", l.dataset.nav === visible.target.id)
          );
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((s) => obs.observe(s));
    }
  }

  async function init() {
    if (typeof window.ethers === "undefined") {
      showAlert(
        "ethers.js Not Loaded",
        "Run `npm run setup:vendor` (or `npm install`) to copy ethers.umd.min.js into frontend/vendor/.",
        "error"
      );
    }

    renderPrototypes();
    renderReceipts();
    initEvents();
    updateHeaderUI();

    // Gently check if user already authorized MetaMask on this origin
    if (window.ethereum) {
      bindEthereumEvents();
      try {
        const accounts = await window.ethereum.request({ method: "eth_accounts" });
        if (accounts && accounts.length > 0) {
          state.provider = new ethers.BrowserProvider(window.ethereum);
          const net = await state.provider.getNetwork();
          state.chainId = Number(net.chainId);
          state.signer = await state.provider.getSigner();
          state.address = ethers.getAddress(accounts[0]);
          await refreshOnChainState();
        }
      } catch {
        // Silent — user can click Connect MetaMask manually
      }
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
