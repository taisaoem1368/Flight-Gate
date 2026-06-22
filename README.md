# TestFlight VN — Hướng Dẫn Deploy

Landing page cho dịch vụ đẩy app iOS lên TestFlight tại **testflightvn.xyz**.

---

## Yêu cầu máy chủ

- CentOS 7 (hoặc tương đương)
- RAM tối thiểu: 1GB
- Đã trỏ domain `testflightvn.xyz` về IP máy chủ

---

## Bước 1 — Cài Docker

```bash
# Thêm repo Docker
sudo yum install -y yum-utils
sudo yum-config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo

# Cài Docker Engine
sudo yum install -y docker-ce docker-ce-cli containerd.io

# Khởi động và bật tự khởi động cùng hệ thống
sudo systemctl enable docker
sudo systemctl start docker

# Kiểm tra Docker đã chạy
sudo docker --version
```

---

## Bước 2 — Cài Docker Compose

```bash
sudo curl -L "https://github.com/docker/compose/releases/download/v2.27.0/docker-compose-linux-x86_64" \
  -o /usr/local/bin/docker-compose

sudo chmod +x /usr/local/bin/docker-compose

# Kiểm tra
docker-compose --version
```

---

## Bước 3 — Mở cổng Firewall

```bash
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
```

---

## Bước 4 — Upload code lên server

**Trên máy local** — nén project (bỏ qua node_modules):

```bash
zip -r testflightvn.zip . -x "node_modules/*" -x "*/node_modules/*" -x ".git/*"
```

**Upload lên server** (thay `YOUR_SERVER_IP`):

```bash
scp testflightvn.zip root@YOUR_SERVER_IP:/var/www/
```

**Trên server** — giải nén:

```bash
mkdir -p /var/www/testflightvn
cd /var/www/testflightvn
unzip /var/www/testflightvn.zip
```

---

## Bước 5 — Build và chạy

```bash
cd /var/www/testflightvn

# Build Docker image và chạy container (lần đầu mất khoảng 5–10 phút)
sudo docker-compose up -d --build
```

Sau khi xong, mở trình duyệt vào `http://testflightvn.xyz` — trang sẽ hiển thị.

---

## Bước 6 — Cài SSL miễn phí (HTTPS)

```bash
# Cài certbot
sudo yum install -y epel-release
sudo yum install -y certbot

# Tắt container tạm thời để certbot dùng cổng 80
cd /var/www/testflightvn
sudo docker-compose down

# Lấy chứng chỉ SSL cho domain
sudo certbot certonly --standalone \
  -d testflightvn.xyz \
  -d www.testflightvn.xyz

# Chứng chỉ được lưu tại:
# /etc/letsencrypt/live/testflightvn.xyz/fullchain.pem
# /etc/letsencrypt/live/testflightvn.xyz/privkey.pem
```

**Cập nhật nginx.conf để bật HTTPS** — mở file `docker/nginx.conf` và thêm block sau:

```nginx
server {
    listen 443 ssl;
    server_name testflightvn.xyz www.testflightvn.xyz;

    ssl_certificate /etc/letsencrypt/live/testflightvn.xyz/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/testflightvn.xyz/privkey.pem;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|webp)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}

# Tự chuyển HTTP → HTTPS
server {
    listen 80;
    server_name testflightvn.xyz www.testflightvn.xyz;
    return 301 https://$host$request_uri;
}
```

**Cập nhật docker-compose.yml** để mount chứng chỉ vào container — mở `docker-compose.yml` và sửa thành:

```yaml
services:
  web:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: testflightvn
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - /etc/letsencrypt:/etc/letsencrypt:ro
```

**Khởi động lại:**

```bash
sudo docker-compose up -d --build
```

---

## Tự động gia hạn SSL

```bash
# Thêm cron job gia hạn SSL tự động (chạy 2 lần/tháng)
echo "0 3 1,15 * * certbot renew --quiet && cd /var/www/testflightvn && docker-compose restart" \
  | sudo tee -a /etc/crontab
```

---

## Lệnh quản lý hàng ngày

| Lệnh | Mô tả |
|------|-------|
| `sudo docker-compose ps` | Xem trạng thái container |
| `sudo docker-compose logs -f` | Xem log realtime |
| `sudo docker-compose up -d --build` | Build lại sau khi cập nhật code |
| `sudo docker-compose down` | Dừng trang |
| `sudo docker-compose restart` | Khởi động lại |

---

## Cập nhật trang sau này

Mỗi khi sửa nội dung, chỉ cần:

```bash
# 1. Upload code mới lên server (dùng scp hoặc git pull)
cd /var/www/testflightvn
git pull   # nếu dùng Git

# 2. Build lại và deploy
sudo docker-compose up -d --build
```
