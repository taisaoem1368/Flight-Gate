# TestFlight VN — Hướng Dẫn Deploy

Landing page cho dịch vụ đẩy app iOS lên TestFlight tại **testflightvn.xyz**.

---

## Yêu cầu máy chủ

- CentOS 7 (hoặc tương đương)
- RAM tối thiểu: 1GB
- Đã trỏ domain `testflightvn.xyz` về IP máy chủ

---

# Cách 1 — Deploy bằng Docker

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

## Bước 2 — Cài Docker Compose

```bash
sudo curl -L "https://github.com/docker/compose/releases/download/v2.27.0/docker-compose-linux-x86_64" \
  -o /usr/local/bin/docker-compose

sudo chmod +x /usr/local/bin/docker-compose

# Kiểm tra
docker-compose --version
```

## Bước 3 — Mở cổng Firewall

```bash
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
```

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

## Bước 5 — Build và chạy

```bash
cd /var/www/testflightvn

# Build Docker image và chạy container (lần đầu mất khoảng 5–10 phút)
sudo docker-compose up -d --build
```

Sau khi xong, mở trình duyệt vào `http://testflightvn.xyz` — trang sẽ hiển thị.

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
```

**Cập nhật `docker/nginx.conf`** — thêm block HTTPS:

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

server {
    listen 80;
    server_name testflightvn.xyz www.testflightvn.xyz;
    return 301 https://$host$request_uri;
}
```

**Cập nhật `docker-compose.yml`** — mount chứng chỉ vào container:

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

```bash
sudo docker-compose up -d --build
```

## Tự động gia hạn SSL (Docker)

```bash
echo "0 3 1,15 * * certbot renew --quiet && cd /var/www/testflightvn && docker-compose restart" \
  | sudo tee -a /etc/crontab
```

## Lệnh quản lý hàng ngày (Docker)

| Lệnh | Mô tả |
|------|-------|
| `sudo docker-compose ps` | Xem trạng thái container |
| `sudo docker-compose logs -f` | Xem log realtime |
| `sudo docker-compose up -d --build` | Build lại sau khi cập nhật code |
| `sudo docker-compose down` | Dừng trang |
| `sudo docker-compose restart` | Khởi động lại |

---

# Cách 2 — Deploy bằng Apache HTTPD

## Bước 1 — Cài Node.js và pnpm (để build)

```bash
# Cài Node.js 20
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo yum install -y nodejs

# Kiểm tra
node -v

# Cài pnpm
npm install -g pnpm
```

## Bước 2 — Upload và build code

**Trên máy local** — nén project:

```bash
zip -r testflightvn.zip . -x "node_modules/*" -x "*/node_modules/*" -x ".git/*"
```

**Upload và giải nén trên server:**

```bash
scp testflightvn.zip root@YOUR_SERVER_IP:/tmp/

mkdir -p /var/www/testflightvn
cd /var/www/testflightvn
unzip /tmp/testflightvn.zip
```

**Build ra file tĩnh:**

```bash
cd /var/www/testflightvn
pnpm install
PORT=80 BASE_PATH=/ pnpm --filter @workspace/testflight-landing run build
```

File build nằm ở: `/var/www/testflightvn/artifacts/testflight-landing/dist/public/`

## Bước 3 — Cài Apache HTTPD

```bash
sudo yum install -y httpd
sudo systemctl enable httpd
sudo systemctl start httpd
```

## Bước 4 — Bật mod_rewrite (bắt buộc cho React SPA)

```bash
# Kiểm tra mod_rewrite đã có chưa
httpd -M | grep rewrite

# Mở file cấu hình httpd
sudo nano /etc/httpd/conf/httpd.conf
```

Tìm dòng `AllowOverride None` trong block `<Directory "/var/www/html">` và **đổi thành**:

```apacheconf
AllowOverride All
```

## Bước 5 — Tạo Virtual Host cho domain

```bash
sudo nano /etc/httpd/conf.d/testflightvn.conf
```

Dán nội dung sau:

```apacheconf
<VirtualHost *:80>
    ServerName testflightvn.xyz
    ServerAlias www.testflightvn.xyz
    DocumentRoot /var/www/testflightvn/artifacts/testflight-landing/dist/public

    <Directory /var/www/testflightvn/artifacts/testflight-landing/dist/public>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>

    ErrorLog /var/log/httpd/testflightvn_error.log
    CustomLog /var/log/httpd/testflightvn_access.log combined
</VirtualHost>
```

## Bước 6 — Tạo file .htaccess cho React SPA

```bash
nano /var/www/testflightvn/artifacts/testflight-landing/dist/public/.htaccess
```

Dán nội dung sau (bắt buộc để React Router hoạt động đúng):

```apacheconf
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [QL]

# Cache assets tĩnh 1 năm
<FilesMatch "\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|webp)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>

# Không cache index.html
<Files "index.html">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
</Files>
```

## Bước 7 — Mở cổng Firewall và khởi động HTTPD

```bash
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload

# Kiểm tra cấu hình Apache không lỗi
sudo apachectl configtest

# Restart Apache
sudo systemctl restart httpd
```

Mở trình duyệt vào `http://testflightvn.xyz` — trang sẽ hiển thị.

## Bước 8 — Cài SSL miễn phí (HTTPS) với Apache

```bash
# Cài certbot cho Apache
sudo yum install -y epel-release
sudo yum install -y certbot python2-certbot-apache

# Lấy chứng chỉ và tự cấu hình HTTPS trong Apache
sudo certbot --apache -d testflightvn.xyz -d www.testflightvn.xyz
```

Certbot tự thêm cấu hình HTTPS vào Virtual Host và tự chuyển HTTP → HTTPS.

## Tự động gia hạn SSL (Apache)

```bash
# Thêm cron job gia hạn SSL tự động
echo "0 3 1,15 * * certbot renew --quiet && systemctl reload httpd" \
  | sudo tee -a /etc/crontab
```

## Cập nhật trang sau này (Apache)

Mỗi khi sửa nội dung, chạy lại lệnh build và copy:

```bash
cd /var/www/testflightvn
git pull   # hoặc upload file mới bằng scp

PORT=80 BASE_PATH=/ pnpm --filter @workspace/testflight-landing run build
# File mới tự động vào dist/public, Apache phục vụ ngay không cần restart
```

## Lệnh quản lý hàng ngày (Apache)

| Lệnh | Mô tả |
|------|-------|
| `sudo systemctl status httpd` | Xem trạng thái Apache |
| `sudo systemctl restart httpd` | Khởi động lại Apache |
| `sudo apachectl configtest` | Kiểm tra config không lỗi |
| `sudo tail -f /var/log/httpd/testflightvn_error.log` | Xem log lỗi realtime |
| `sudo tail -f /var/log/httpd/testflightvn_access.log` | Xem log truy cập |
