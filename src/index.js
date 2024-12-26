require('dotenv').config();
const path = require('path');
const { streamLogs } = require('./log_streamer');
const { readConfig } = require('./conf_reader');
const { optimizeLoadBalancer } = require('./ai_optimizer');

async function main() {
    console.log("🚀 Starting AI Load Balancer Optimizer...");
    
    const logPath = path.join(__dirname, '../access.log');
    const confPath = path.join(__dirname, '../nginx.conf');

    try {
        console.log(\`\\n📊 Streaming and analyzing logs from \${logPath} (Memory Safe)...\`);
        const stats = await streamLogs(logPath);
        console.log(\`✅ Processed \${stats.totalRequests} requests.\`);
        
        console.log(\`\\n⚙️  Reading configuration from \${confPath}...\`);
        const confStr = await readConfig(confPath);
        
        console.log("\\n🧠 Consulting AI Network Engineer for Optimizations...");
        const diff = await optimizeLoadBalancer(stats, confStr);
        
        console.log("\\n--- 💡 Recommended Nginx Configuration Diff ---\\n");
        console.log(diff);
        console.log("\\n-----------------------------------------------\\n");
        
    } catch (error) {
        console.error("❌ Fatal Error:", error.message);
    }
}

main();
