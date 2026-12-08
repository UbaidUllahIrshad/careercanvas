resource "aws_key_pair" "name" {
  key_name   = var.key_name
  public_key = file(var.public_key_path)
}

resource "aws_instance" "app_server" {
  instance_type          = var.instance_type
  key_name               = aws_key_pair.name.key_name
  ami                    = var.ami_id
  vpc_security_group_ids = [var.vpc_security_group_ids]
  subnet_id              = var.subnet_id
  user_data              = file("${path.root}/user_data.tpl")  //change this

  tags = {
    Name = "${var.project_name}_Server"
  }

  root_block_device {
    volume_size = var.volume_size
  }

  provisioner "local-exec" {
    command = templatefile("${path.root}/${var.host_os}-ssh-config.tpl", {
      hostname     = self.public_ip
      user         = "ubuntu"
      identityfile = var.private_key_path
    })
  }
}