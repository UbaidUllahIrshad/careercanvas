variable "vpc_cidr" {
  type = string
  description = "vpc cidr"
}

variable "enable_dns_hostnames" {
  type = bool
  default = true
}



variable "availability_zone" {
    type = string
    default = "us-east-1a"
}

variable "subnet_cidr" {
  type = string
  description = "subnet cidr block for VM"
}

variable "map_public_ip_on_launch" {
  type = bool
  default = true
}

variable "destination_cidr_block" {
  type = string
  default = "0.0.0.0/0"

}

variable "project_name" {
  type = string
}




