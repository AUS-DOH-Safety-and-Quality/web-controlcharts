import path from "node:path";
import { runBuild, watchAndRebuild } from "./build";

const distRoot = path.join(process.cwd(), "dist");
// Set from the "config" block in package.json, which the runner exports as npm_package_config_*.
const port = Number(process.env.PORT || process.env.npm_package_config_dev_server_port) || 3100;

await runBuild("development");
watchAndRebuild("development");

async function fetch(request: Request): Promise<Response> {
  const pathname = decodeURIComponent(new URL(request.url).pathname);
  const filePath = path.join(distRoot, pathname === "/" ? "index.html" : pathname);
  const file = Bun.file(filePath);

  if (!filePath.startsWith(distRoot) || !(await file.exists())) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(file);
}

// "localhost" resolves to whichever loopback family the OS prefers; binding both
// avoids a client on the other family hitting a bare connection refused.
Bun.serve({ hostname: "127.0.0.1", port, fetch });
Bun.serve({ hostname: "::1", port, fetch });

console.log(`Dev server running at http://localhost:${port}/`);
