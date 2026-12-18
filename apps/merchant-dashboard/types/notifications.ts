export interface Notification {
    id: number
    category: string
    title: string
    message: string
    /** Money amount (EGP) substituted for `{amount}` in the message. */
    amount?: number
    time: string
    icon: string
    iconColor: string
    bgColor: string
    read: boolean
    type: string
}