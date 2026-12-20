// Infinity Soluções BC Pintura — dados editáveis centralizados
const CONFIG = {
  whatsappPrincipal: "5547997298624", // (47) 99729-8624
};

document.getElementById("year").textContent = new Date().getFullYear();

// Menu mobile
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Formulário de orçamento em 3 etapas → WhatsApp
const form = document.getElementById("quoteForm");
const steps = [...form.querySelectorAll(".qstep")];
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const sendBtn = document.getElementById("sendBtn");
const errorBox = document.getElementById("formError");
const bar = document.getElementById("progressBar");
const label = document.getElementById("progressLabel");
const stepNames = ["O ambiente", "O resultado", "Seu contato"];
let current = 1;

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.hidden = !msg;
}
function render() {
  steps.forEach(s => s.classList.toggle("active", +s.dataset.step === current));
  bar.style.width = (current / 3 * 100) + "%";
  label.textContent = `Etapa ${current} de 3 — ${stepNames[current - 1]}`;
  backBtn.hidden = current === 1;
  nextBtn.hidden = current === 3;
  sendBtn.hidden = current !== 3;
  showError("");
}
function picked(name) {
  const el = form.querySelector(`input[name="${name}"]:checked`);
  return el ? el.value : "";
}
function validateStep() {
  if (current === 1 && !picked("ambiente")) return "Escolha o ambiente para continuar.";
  if (current === 2 && !picked("objetivo")) return "Escolha o resultado que você procura.";
  if (current === 3) {
    const nome = form.nome.value.trim();
    const tel = form.telefone.value.replace(/\D/g, "");
    if (nome.length < 2) return "Conta pra gente o seu nome.";
    if (tel.length < 10) return "Confira seu WhatsApp com DDD, por favor.";
  }
  return "";
}
nextBtn.addEventListener("click", () => {
  const err = validateStep();
  if (err) return showError(err);
  current = Math.min(3, current + 1);
  render();
  form.scrollIntoView({ behavior: "smooth", block: "center" });
});
backBtn.addEventListener("click", () => { current = Math.max(1, current - 1); render(); });
form.addEventListener("change", () => showError(""));

form.addEventListener("submit", e => {
  e.preventDefault();
  const err = validateStep();
  if (err) return showError(err);
  const linhas = [
    "Olá! Gostaria de solicitar um orçamento com a Infinity Soluções BC Pintura.",
    "",
    `Nome: ${form.nome.value.trim()}`,
    `Meu WhatsApp: ${form.telefone.value.trim()}`,
    `Ambiente: ${picked("ambiente")}`,
    `Objetivo: ${picked("objetivo")}`,
  ];
  if (form.detalhes.value.trim()) linhas.push(`Detalhes: ${form.detalhes.value.trim()}`);
  if (form.local.value.trim()) linhas.push(`Localização: ${form.local.value.trim()}`);
  if (form.periodo.value) linhas.push(`Melhor período para contato: ${form.periodo.value}`);
  linhas.push("", "Gostaria de conversar sobre o projeto.");
  const url = `https://wa.me/${CONFIG.whatsappPrincipal}?text=${encodeURIComponent(linhas.join("\n"))}`;
  window.open(url, "_blank", "noopener");
});
render();

// Botão flutuante some sobre o formulário para não cobrir os botões
const floatBtn = document.querySelector(".float-whats");
if (floatBtn && form) {
  new IntersectionObserver(entries => {
    entries.forEach(e => floatBtn.classList.toggle("concealed", e.isIntersecting));
  }, { threshold: 0.08 }).observe(form);
}
