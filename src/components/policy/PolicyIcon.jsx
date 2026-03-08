import { Lock, FileText, Shield, Truck, RefreshCw, CreditCard } from "lucide-react";

export function PolicyIcon({ name, ...props }) {
    switch (name) {
        case "Lock":
            return <Lock {...props} />;
        case "FileText":
            return <FileText {...props} />;
        case "Shield":
            return <Shield {...props} />;
        case "Truck":
            return <Truck {...props} />;
        case "RefreshCw":
            return <RefreshCw {...props} />;
        case "CreditCard":
            return <CreditCard {...props} />;
        default:
            return <FileText {...props} />;
    }
}
