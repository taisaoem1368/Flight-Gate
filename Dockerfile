# ── Stage 1: Build ──────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Cài pnpm
RUN npm install -g pnpm

# Copy workspace config trước để cache layer dependencies
COPY pnpm-workspace.yaml ./
COPY package.json ./
COPY pnpm-lock.yaml ./

# Copy toàn bộ source (cần vì đây là monorepo)
COPY . .

# Cài tất cả dependencies
RUN pnpm install --frozen-lockfile

# Build landing page (PORT và BASE_PATH bắt buộc khi build)
RUN PORT=80 BASE_PATH=/ pnpm --filter @workspace/testflight-landing run build

# ── Stage 2: Serve với Nginx ─────────────────────────────────────────────────
FROM nginx:stable-alpine

# Xóa config mặc định của nginx
RUN rm /etc/nginx/conf.d/default.conf

# Copy nginx config tuỳ chỉnh
COPY docker/nginx.conf /etc/nginx/conf.d/testflightvn.conf

# Copy file build ra từ stage 1
COPY --from=builder /app/artifacts/testflight-landing/dist/public /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
