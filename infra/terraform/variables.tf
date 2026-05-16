variable "aws_region" {
  description = "AWS region for future PayFlow resources."
  type        = string
  default     = "eu-west-2"
}

variable "project_name" {
  description = "Prefix for placeholder infrastructure resources."
  type        = string
  default     = "payflow"
}
