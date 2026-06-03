/** @type {import('pm2').StartOptions} */
module.exports = {
  apps: [
    {
      name: "casebang-ait",
      cwd: ".next/standalone",
      script: "server.js",
      instances: 1,
      autorestart: true,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "0.0.0.0",
        NEXT_TELEMETRY_DISABLED: "1",
      },
    },
  ],
};
