export interface Expert {
  id: string;
  name: string;
  role: string;
  rate: number;
  experience: string;
  imageUrl: string;
  topRated?: boolean;
  formerRole?: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'upcoming' | 'final';
  amount?: number;
  paymentStatus?: string;
}

export interface MentorshipRequest {
  id: string;
  senderName: string;
  senderAvatar: string;
  company: string;
  status: string;
  message: string;
  receivedAt: string;
}
