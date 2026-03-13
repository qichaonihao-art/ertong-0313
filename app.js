// 主应用逻辑
const themeSelect = document.getElementById("theme-select");
const customThemeGroup = document.getElementById("custom-theme-group");
const customThemeInput = document.getElementById("custom-theme");
const titleInput = document.getElementById("title-input");
const apiKeyInput = document.getElementById("api-key");
const generateBtn = document.getElementById("generate-btn");
const promptPreview = document.getElementById("prompt-preview");
const promptText = document.getElementById("prompt-text");
const statusSection = document.getElementById("status-section");
const statusText = document.getElementById("status-text");
const taskIdDisplay = document.getElementById("task-id-display");
const resultSection = document.getElementById("result-section");
const resultImage = document.getElementById("result-image");
const downloadLink = document.getElementById("download-link");
const regenerateBtn = document.getElementById("regenerate-btn");
const errorSection = document.getElementById("error-section");
const errorTextEl = document.getElementById("error-text");

// 从 localStorage 恢复 API Key
const savedKey = localStorage.getItem("kie_api_key");
if (savedKey) apiKeyInput.value = savedKey;

apiKeyInput.addEventListener("input", () => {
  localStorage.setItem("kie_api_key", apiKeyInput.value.trim());
});

themeSelect.addEventListener("change", () => {
  const isCustom = themeSelect.value === "自定义";
  customThemeGroup.style.display = isCustom ? "block" : "none";
  if (!isCustom && themeSelect.value) {
    titleInput.placeholder = `如：《走进${themeSelect.value}》`;
  }
});

generateBtn.addEventListener("click", generate);
regenerateBtn.addEventListener("click", generate);

async function generate() {
  const theme = themeSelect.value === "自定义"
    ? customThemeInput.value.trim()
    : themeSelect.value;
  const title = titleInput.value.trim();
  const apiKey = apiKeyInput.value.trim();
  const resolution = document.querySelector('input[name="resolution"]:checked').value;

  if (!theme) return showError("请选择或输入主题");
  if (!title) return showError("请输入小报标题");
  if (!apiKey) return showError("请输入 kie.ai API Key");

  clearError();
  resultSection.style.display = "none";

  const vocab = VOCAB_DB[theme] || null;
  const prompt = buildPrompt(theme, title, vocab);

  promptText.textContent = prompt;
  promptPreview.style.display = "block";

  generateBtn.disabled = true;
  statusSection.style.display = "block";
  statusText.textContent = "正在提交任务...";
  taskIdDisplay.textContent = "";

  try {
    const taskId = await createTask(apiKey, prompt, resolution);
    taskIdDisplay.textContent = `任务 ID: ${taskId}`;
    statusText.textContent = "生成中，请稍候...";

    const imageUrl = await pollTask(apiKey, taskId, (state, count) => {
      statusText.textContent = `生成中... (${count * 4}s)`;
    });

    statusSection.style.display = "none";
    resultImage.src = imageUrl;
    downloadLink.href = imageUrl;
    resultSection.style.display = "block";
  } catch (err) {
    statusSection.style.display = "none";
    showError(err.message);
  } finally {
    generateBtn.disabled = false;
  }
}

function showError(msg) {
  errorTextEl.textContent = msg;
  errorSection.style.display = "block";
}

function clearError() {
  errorSection.style.display = "none";
}
