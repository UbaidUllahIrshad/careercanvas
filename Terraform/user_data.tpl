#!/bin/bash
set -e

# 1. Update packages and install prerequisites
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y ca-certificates curl gnupg lsb-release git certbot dnsutils

# Install Docker CE & Compose plugin
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg

echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null

apt-get update -y
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# 2. Configure user permissions
usermod -aG docker ubuntu

# 3. Create 2GB Swap space (prevents Out-Of-Memory crashes on EC2 micro instances)
if [ ! -f /swapfile ]; then
    fallocate -l 2G /swapfile
    chmod 600 /swapfile
    mkswap /swapfile
    swapon /swapfile
    echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

# 4. Fetch EC2 Public IP and sync with DuckDNS
PUBLIC_IP=$(curl -s http://checkip.amazonaws.com)
echo "Instance Public IP: $PUBLIC_IP"
curl -s "https://www.duckdns.org/update?domains=careercanvas&token=caa0ac4f-d411-4f82-973e-28864a861c5a&ip=$PUBLIC_IP"
echo ""

# 5. Wait for DuckDNS DNS propagation (up to 20 attempts / ~3.5 minutes)
echo "Verifying DuckDNS DNS resolution..."
for i in {1..20}; do
    RESOLVED_IP=$(dig +short careercanvas.duckdns.org | tail -n1)
    if [ "$RESOLVED_IP" == "$PUBLIC_IP" ]; then
        echo "DuckDNS domain successfully propagated to $PUBLIC_IP"
        break
    fi
    echo "Attempt $i: Resolved ($RESOLVED_IP) does not match Public ($PUBLIC_IP). Waiting 10 seconds..."
    sleep 10
done

# 6. Issue Let's Encrypt SSL Certificate
echo "Generating SSL Certificate via Certbot..."
certbot certonly --standalone \
  -d careercanvas.duckdns.org \
  --non-interactive \
  --agree-tos \
  -m ubaidkamboh393@gmail.com

# 7. Grant broad read permissions to host SSL certificate tree
chmod -R 755 /etc/letsencrypt

# 8. Clone the repository
mkdir -p /home/ubuntu/careercanvas
git clone https://github.com/UbaidUllahIrshad/careercanvas.git /home/ubuntu/careercanvas
chown -R ubuntu:ubuntu /home/ubuntu/careercanvas

# 9. Sync host certificates into compose mount folder (dereferencing symlinks via -L)
mkdir -p /home/ubuntu/careercanvas/certbot/conf
mkdir -p /home/ubuntu/careercanvas/certbot/www
cp -RL /etc/letsencrypt/* /home/ubuntu/careercanvas/certbot/conf/
chmod -R 755 /home/ubuntu/careercanvas/certbot

# 10. Start Docker Compose Stack & Sync Database Schema
cd /home/ubuntu/careercanvas
docker compose up -d
sleep 10
docker exec JP_backend npx prisma db push