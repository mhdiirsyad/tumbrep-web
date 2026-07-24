import { Card, CardContent } from "../ui/card";

interface StatisticCardProps {
    title: {
        label: string;
        style?: string;
    };
    value: string | number;
    icon: React.ReactNode;
    style: string;
}

export default function StatisticCard({ title, value, icon, style }: StatisticCardProps) {
    return (
        <Card 
            size="sm"
            className={`w-full max-w-sm mx-auto border-2 flex flex-col items-center justify-center ${style}`}
        >
            <CardContent className="flex flex-col items-center justify-center gap-2">
                {icon}
                <p className="text-xl font-bold">{value}</p>
                <span className={`text-sm ${title.style || "text-surface-tint"}`}>{title.label}</span>
            </CardContent>
        </Card>
    )
}