import { DomainEvent } from '@payflow/shared';

export type EventHandler<T extends DomainEvent = DomainEvent> = (event: T) => Promise<void> | void;

export abstract class EventBus {
  abstract publish<T extends DomainEvent>(event: T): Promise<void>;
  abstract subscribe<T extends DomainEvent['type']>(
    eventType: T,
    handler: EventHandler<Extract<DomainEvent, { type: T }>>,
  ): void;
}
