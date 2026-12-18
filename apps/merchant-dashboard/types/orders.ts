export interface Order {
    id: number
    customer: string
    phone: string
    initials: string
    avatarBg: string
    itemsCount: number
    total: number
    paymentStatus: string
    orderStatus: string
    time: string
    active: boolean
}