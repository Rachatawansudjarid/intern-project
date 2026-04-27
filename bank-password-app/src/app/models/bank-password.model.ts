export interface BankPassword {
  id?: number;
  bankCode: string;
  username: string;
  password1: string;
  password2: string;
  createdDate: string;
  expiryDate: string;
  nextExpiryDate: string;
}

export interface BankPasswordResponse {
  data: BankPassword[];
  total: number;
  page: number;
  pageSize: number;
}
