// Must match JSON received from backend
export type BackendTestResult = {
  readonly message: string;
  readonly root_path: string;
};
