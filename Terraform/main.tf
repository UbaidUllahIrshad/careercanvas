module "networking" {
  source       = "./modules/networking"
  project_name = var.project_name
  subnet_cidr  = var.subnet_cidr
  vpc_cidr     = var.vpc_cidr
}

module "compute" {
  source                 = "./modules/compute"
  project_name           = var.project_name
  host_os                = var.host_os
  subnet_id              = module.networking.subnet_id
  ami_id                 = data.aws_ami.VM_ami.id
  vpc_security_group_ids = module.networking.security_group_id
  private_key_path       = var.private_key_path
  public_key_path        = var.public_key_path
  key_name               = var.key_name
  volume_size            = var.volume_size

}