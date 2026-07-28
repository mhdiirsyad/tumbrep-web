import DestinationForm from "@/components/app/form/destination-form"

export default function AdminAddDestinationPage() {
    return (
        <div className="max-w-3xl mx-auto py-4 px-4 w-full">
            <h1 className="text-2xl font-bold text-primary mb-6">Tambah Destinasi</h1>
            <DestinationForm />
        </div>
    )
}
