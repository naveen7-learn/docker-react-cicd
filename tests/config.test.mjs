import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("package.json includes expected CI scripts", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.scripts.build, "vite build");
  assert.equal(pkg.scripts.test, "node --test tests/**/*.test.mjs");
});

test("Dockerfile is multi-stage and exposes port 8080", () => {
  const dockerfile = read("Dockerfile");
  assert.match(dockerfile, /FROM node:20-alpine AS build/);
  assert.match(dockerfile, /FROM nginx:1\.27-alpine AS production/);
  assert.match(dockerfile, /EXPOSE 8080/);
});

test("nginx config enables SPA fallback and gzip", () => {
  const nginx = read("nginx.conf");
  assert.match(nginx, /try_files \$uri \$uri\/ \/index\.html;/);
  assert.match(nginx, /gzip on;/);
});
