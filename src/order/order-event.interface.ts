export interface OrderCreateEvent {
    orderId: string,
    userId: string,
    totalPrice: number
}