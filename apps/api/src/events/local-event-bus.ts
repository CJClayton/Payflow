import { Injectable } from '@nestjs/common';
import { DomainEvent } from '@payflow/shared';
import { EventBus, EventHandler } from './event-bus';

@Injectable()
export class LocalEventBus extends EventBus {
  private readonly handlers = new Map<DomainEvent['type'], EventHandler[]>();

  async publish<T extends DomainEvent>(event: T): Promise<void> {
    const handlers = this.handlers.get(event.type) ?? [];
    for (const handler of handlers) {
      await handler(event);
    }
  }

  subscribe<T extends DomainEvent['type']>(
    eventType: T,
    handler: EventHandler<Extract<DomainEvent, { type: T }>>,
  ): void {
    const handlers = this.handlers.get(eventType) ?? [];
    handlers.push(handler as EventHandler);
    this.handlers.set(eventType, handlers);
  }
}
