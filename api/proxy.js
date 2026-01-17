// Vercel 微信 API 代理
// 创建方法：
// 1. 在 GitHub 创建仓库
// 2. 创建文件 api/proxy.js
// 3. 复制此代码
// 4. 导入到 Vercel 部署

export default async function handler(req, res) {
  // 启用 CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // 处理预检请求
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    const { path } = req.query;

    // 构建微信 API URL
    const wechatUrl = `https://api.weixin.qq.com/${path.join('/')}`;

    console.log(`[Proxy] ${req.method} ${wechatUrl}`);

    // 转发请求
    const response = await fetch(wechatUrl, {
      method: req.method,
      headers: req.headers,
      body: req.method !== 'GET' ? req.body : undefined
    });

    const data = await response.text();

    // 返回响应
    res.status(response.status).send(data);
  } catch (error) {
    console.error('[Error]', error);
    res.status(500).json({ error: error.message });
  }
}
