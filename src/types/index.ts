export interface Template {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  genre: 'space' | 'jungle' | 'ocean' | string;
  stylePrompt: string;
  storyStructure: string[];
  mood?: string;
}

export interface ChildDetails {
  name: string;
  age: number;
  grade: string;
  interests: string[];
  photoUrl?: string;
  email: string;
}

export interface StoryPage {
  pageNum: number;
  storyText: string;
  imageUrl: string;
  avatarUrl?: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface BookOrder {
  id: string;
  templateId: string;
  childDetails: ChildDetails;
  storyPages: StoryPage[];
  pdfUrl?: string;
  pdf_url?: string;
  editCount?: number;
  edit_count?: number;
  status: 'generating' | 'completed' | 'failed' | 'preview' | 'paid' | string;
  paymentStatus?: 'pending' | 'paid' | string;
  payment_status?: 'pending' | 'paid' | string;
  shippingAddress?: ShippingAddress;
  shipping_address?: ShippingAddress;
  razorpayOrderId?: string;
  razorpay_order_id?: string;
  razorpayPaymentId?: string;
  razorpay_payment_id?: string;
  createdAt?: string;
}
