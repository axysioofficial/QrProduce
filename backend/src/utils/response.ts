export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiErrorDetail {
  field?: string;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: ApiErrorDetail[];
}

export const buildSuccess = <T>(message: string, data: T): ApiSuccessResponse<T> => ({
  success: true,
  message,
  data,
});

export const buildError = (message: string, errors?: ApiErrorDetail[]): ApiErrorResponse =>
  errors && errors.length > 0
    ? { success: false, message, errors }
    : { success: false, message };
