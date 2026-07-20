export const formatWhatsapp = (nohp: string) : string => {
    let formatted = nohp.replace(/\D/g, '')
    if(formatted.startsWith('0')) {
        formatted = '62' + formatted.slice(1)
    } else if(formatted.startsWith('+62')) {
        formatted = '62' + formatted.slice(3)
    }

    return formatted
}