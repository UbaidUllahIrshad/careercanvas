output "vpc_id" {
  description = "ID of the created VPC"
  value       = aws_vpc.app_vpc.id
}

output "subnet_id" {
  description = "ID of the public subnet"
  value       = aws_subnet.app_subnet.id
}

output "security_group_id" {
  description = "ID of the security group"
  value       = aws_security_group.app_sg.id
}