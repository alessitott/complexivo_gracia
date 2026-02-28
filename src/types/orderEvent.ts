export type OrderEvent = {
    id: string;
    order_id: number;
    event_type?:string;
    source?: string;
    note?:string;
    created_at?:string;
};