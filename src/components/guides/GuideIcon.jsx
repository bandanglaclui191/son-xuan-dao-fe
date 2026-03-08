import { ClipboardList, BrickWall, Paintbrush, Target, Palette, Wrench, Package } from "lucide-react";

export function GuideIcon({ name, ...props }) {
    switch (name) {
        case "ClipboardList":
            return <ClipboardList {...props} />;
        case "BrickWall":
            return <BrickWall {...props} />;
        case "Paintbrush":
            return <Paintbrush {...props} />;
        case "Target":
            return <Target {...props} />;
        case "Palette":
            return <Palette {...props} />;
        case "Wrench":
            return <Wrench {...props} />;
        case "Package":
            return <Package {...props} />;
        default:
            return <ClipboardList {...props} />;
    }
}
