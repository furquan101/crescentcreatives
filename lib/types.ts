export type MessageType = 'user' | 'bot';

export interface Message {
    id: string;
    type: MessageType;
    content: string;
    timestamp: Date;
}

export interface QuickAction {
    label: string;
    value: string;
}
