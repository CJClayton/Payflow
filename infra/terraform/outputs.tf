output "event_bus_name" {
  value = aws_cloudwatch_event_bus.payflow.name
}

output "risk_queue_url" {
  value = aws_sqs_queue.risk_queue.url
}
