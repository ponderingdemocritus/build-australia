export interface D1PreparedStatementLike {
  bind: (...values: unknown[]) => D1PreparedStatementLike;
  run: () => Promise<unknown>;
}

export interface D1DatabaseLike {
  prepare: (query: string) => D1PreparedStatementLike;
}

export interface ApiBindings {
  DB?: D1DatabaseLike;
}

export interface ApiEnv {
  Bindings: ApiBindings;
}
