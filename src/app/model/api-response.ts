export interface ApiResponse<T> {
  success: boolean; // Indicates success or failure of the operation
  message?: string; // Optional message for feedback (e.g., for create, update, delete)
  data?: T; // Optional data for operations like get or show
}
