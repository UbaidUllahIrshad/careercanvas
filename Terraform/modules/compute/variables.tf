variable "key_name" {
  type = string
 
}

variable "instance_type" {
  type = string
  default = "t3.micro"
}


variable "ami_id" {
  type = string

}

variable "vpc_security_group_ids" {
  type = string

}

variable "subnet_id" {
  type = string
  description = "subnet id"
}

variable "volume_size" {
  type = number
  
}

variable "host_os" {
  type = string
}


variable "private_key_path" {
  description = "Path to the private SSH key used to connect to the EC2 instance."
  type        = string
}

variable "public_key_path" {
  description = "Path to the public SSH key to upload to AWS"
  type        = string
}

variable "project_name" {
  type = string
}