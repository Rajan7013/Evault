
'use client';

/**
 * Defines the public-facing context of a security rule violation.
 * This information is considered safe to display to the developer.
 */
export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  requestResourceData?: any; // The data being sent in a write request
};

/**
 * A custom error class for Firestore permission-denied errors.
 * It encapsulates the context of the failed operation, which can then be
 * broadcast by an event emitter and displayed in the UI for debugging.
 */
export class FirestorePermissionError extends Error {
  public readonly public: SecurityRuleContext;

  constructor(context: SecurityRuleContext) {
    const message = `Firestore Permission Denied: ${context.operation} on ${context.path}`;
    super(message);
    this.name = 'FirestorePermissionError';

    // This 'public' property holds the context that is safe to display
    // in the developer's UI.
    this.public = context;
  }
}

    