terraform {
  required_version = ">= 1.6.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# Placeholder for the future cloud event bus. The local app currently uses
# LocalEventBus so learners can practise the architecture without AWS credentials.
resource "aws_cloudwatch_event_bus" "payflow" {
  name = "${var.project_name}-events"
}

resource "aws_sqs_queue" "risk_queue" {
  name = "${var.project_name}-risk-queue"
}

# Minimal role placeholder for a future worker or ECS task that consumes SQS.
resource "aws_iam_role" "payflow_worker" {
  name = "${var.project_name}-worker"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "ecs-tasks.amazonaws.com"
        }
      }
    ]
  })
}
