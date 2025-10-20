
import { EventEmitter } from 'events';

// This is a simple event emitter that can be used to broadcast errors
// from anywhere in the application. It is used to decouple error sources
// from error handling UI.
export const errorEmitter = new EventEmitter();

    