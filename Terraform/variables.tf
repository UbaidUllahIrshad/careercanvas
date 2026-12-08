variable "project_name" {
  description = "Name of the project"
  type        = string
}

variable "key_name" {
  type = string

}
# for providers.tf
variable "aws_region" {
  type        = string
  default     = "us-east-1"
  description = "AWS region for deployment"
}

# for networking (not ste as default)
variable "vpc_cidr" {
  type        = string
  default     = "10.123.0.0/16"
  description = "VPC CIDR block"
}

variable "subnet_cidr" {
  type        = string
  default     = "10.123.0.0/24"
  description = "Subnet CIDR block"
}

# values are ste in tfvars file .here they are declared (for compute)
variable "host_os" {
  type = string
}
variable "private_key_path" {
  type = string
}

variable "user_data_path" {
  type = string
}

variable "volume_size" {
  type    = number
  default = 20

}

variable "public_key_path" {
  type = string
}







