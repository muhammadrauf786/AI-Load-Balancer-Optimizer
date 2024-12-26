const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

async function optimizeLoadBalancer(stats, currentConfig) {
    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        return \`--- nginx.conf
+++ nginx.conf
@@ -1,7 +1,9 @@
 events {
-    worker_connections 1024;
+    worker_connections 4096;
+    multi_accept on;
 }
 http {
+    gzip on;
+    gzip_types text/plain application/json;
     server {
         listen 80;
         server_name example.com;
\`;
    }

    const systemPrompt = \`You are an Expert Network Engineer and SRE.
    The user will provide Nginx traffic stats and their current nginx.conf file.
    Suggest specific configurations to optimize throughput and reduce latency based on the traffic pattern.
    Output your recommendations strictly as a unified diff format of the nginx.conf file.\`;

    const promptText = \`
    Traffic Stats:
    \${JSON.stringify(stats, null, 2)}
    
    Current Config:
    \${currentConfig}
    \`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: promptText }
            ],
            temperature: 0.2,
        });

        return response.choices[0].message.content.trim();
    } catch (error) {
        throw new Error(\`AI Optimization Failed: \${error.message}\`);
    }
}

module.exports = { optimizeLoadBalancer };
