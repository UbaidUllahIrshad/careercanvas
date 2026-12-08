resource "aws_vpc" "app_vpc" {
  cidr_block = var.vpc_cidr
  enable_dns_hostnames = var.enable_dns_hostnames
  tags = {
    Name="${var.project_name}_vpc"
  }
}

resource "aws_subnet" "app_subnet" {
    vpc_id = aws_vpc.app_vpc.id
    availability_zone = var.availability_zone
    cidr_block = var.subnet_cidr
    map_public_ip_on_launch = var.map_public_ip_on_launch
    tags = {
      Name="${var.project_name}_subnet"
    }
}


resource "aws_internet_gateway" "app_igw" {
  vpc_id= aws_vpc.app_vpc.id
  tags={
    Name="${var.project_name}_gateway"
  }
}

resource "aws_route_table" "app_rt" {
  vpc_id= aws_vpc.app_vpc.id
  tags={
    Name="${var.project_name}_rt"
  }
}

resource "aws_route" "app_r" {
  route_table_id= aws_route_table.app_rt.id
  destination_cidr_block= var.destination_cidr_block
  gateway_id= aws_internet_gateway.app_igw.id
}

resource "aws_route_table_association" "app_association" {
    subnet_id= aws_subnet.app_subnet.id
    route_table_id= aws_route_table.app_rt.id  
}


resource "aws_security_group" "app_sg" {
  name= "${var.project_name}_security_groups"
  vpc_id= aws_vpc.app_vpc.id
  description=" ${var.project_name} security group"
  
 ingress {
    description = "SSH access"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # 2. HTTP Access (Port 80) - Required for Certbot SSL challenge & HTTP redirects
  ingress {
    description = "HTTP access"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # 3. HTTPS Access (Port 443) - Secure web traffic
  ingress {
    description = "HTTPS access"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Outbound Rule (Allow all outbound traffic)
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}