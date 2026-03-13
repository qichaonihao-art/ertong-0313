const KIE_API_BASE = "https://api.kie.ai/api/v1/jobs";
const POLL_INTERVAL = 4000;  // 4 秒轮询一次
const POLL_MAX = 75;          // 最多 75 次 = 5 分钟

async function createTask(apiKey, prompt, resolution) {
  const res = await fetch(`${KIE_API_BASE}/createTask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "nano-banana-pro",
      input: {
        prompt,
        image_input: [],
        aspect_ratio: "3:4",
        resolution,
        output_format: "png"
      }
    })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`创建任务失败 (${res.status}): ${err.msg || res.statusText}`);
  }

  const data = await res.json();
  if (data.code !== 200) throw new Error(`API 错误: ${data.msg}`);
  return data.data.taskId;
}

async function pollTask(apiKey, taskId, onStatus) {
  for (let i = 0; i < POLL_MAX; i++) {
    await new Promise(r => setTimeout(r, POLL_INTERVAL));

    const res = await fetch(`${KIE_API_BASE}/recordInfo?taskId=${taskId}`, {
      headers: { "Authorization": `Bearer ${apiKey}` }
    });

    if (!res.ok) throw new Error(`查询任务失败 (${res.status})`);

    const data = await res.json();
    if (data.code !== 200) throw new Error(`API 错误: ${data.msg}`);

    const { state, resultJson, failMsg } = data.data;
    onStatus(state, i + 1);

    if (state === "success") {
      const result = JSON.parse(resultJson);
      return result.resultUrls[0];
    }
    if (state === "fail") {
      throw new Error(`生成失败: ${failMsg || "未知错误"}`);
    }
  }
  throw new Error("生成超时，请稍后重试");
}
