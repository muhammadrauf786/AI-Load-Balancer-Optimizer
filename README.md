# AI Load Balancer Optimizer

An Infrastructure Performance tool that optimizes your Nginx or HAProxy servers. It processes massive access logs without crashing by using Node.js Streams, correlates the traffic patterns against your configuration file, and provides AI-driven specific tweaks to improve throughput and latency.

## Features
- **Streaming Log Parser:** Memory-safe processing of 50GB+ access logs using `fs.createReadStream` and `readline`.
- **Config Analyzer:** Reads and parses `nginx.conf` files.
- **AI Optimization:** Suggests specific directives (like `worker_connections`, `gzip`, or `least_conn`) based on actual traffic bottlenecks.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Prepare your files:
   Place your `access.log` and `nginx.conf` in the project root (they are ignored by git).
3. Set your environment variables:
   ```
   OPENAI_API_KEY=your_api_key
   ```
4. Run the optimizer:
   ```bash
   npm start
   ```

**Author:** Muhammad Rauf
